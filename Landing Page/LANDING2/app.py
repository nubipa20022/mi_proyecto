from flask import Flask, request, render_template, redirect, url_for, session
import mysql.connector
import re
import random
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from werkzeug.security import generate_password_hash
from werkzeug.security import check_password_hash


app = Flask(__name__)
app.secret_key = "una_clave_super_secreta_y_unica"

db_config = {
    'host': 'localhost',
    'user': 'root',
    'password': 'Pipo#21721',
    'database': 'equality'
   
}

def validar_nombre(texto):
    return bool(re.fullmatch(r"[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+", texto))

def validar_correo(correo):
    return bool(re.fullmatch(r"[^@]+@[^@]+\.[^@]+", correo))

def enviar_codigo(correo, codigo):
    msg = MIMEText(f"Tu código de verificación es: {codigo}")
    msg['Subject'] = 'Código de verificación'
    msg['From'] = 'nubipa20022@gmail.com'
    msg['To'] = correo

    try:
        with smtplib.SMTP_SSL('smtp.gmail.com', 465) as server:
            server.login('nubipa20022@gmail.com', 'xegx rdcl nnfd jgtb')  # 👈 tu contraseña de aplicación
            server.send_message(msg)
        print("✅ Código enviado correctamente")
    except Exception as e:
        print(f"❌ Error enviando código: {e}")

@app.route('/')
def formulario():
    return render_template('index.html', errores={}, nombre='', correo='')

@app.route('/registrar', methods=['POST'])
def registrar():
    nombre = request.form['nombre']
    correo = request.form['correo']

    errores = {}
    if not validar_nombre(nombre):
        errores['nombre'] = "Solo letras y espacios permitidos."
    if not validar_correo(correo):
        errores['correo'] = "Formato de correo inválido."

    if errores:
        return render_template('index.html', errores=errores, nombre=nombre, correo=correo)

    codigo = str(random.randint(100000, 999999))  # Código de 6 dígitos

    try:
        conn = mysql.connector.connect(**db_config)
        cursor = conn.cursor(dictionary=True)

        # 🔎 Verificar si el correo ya existe
        cursor.execute("SELECT * FROM registro WHERE correo=%s", (correo,))
        existente = cursor.fetchone()

        if existente:
            # Si ya existe, mostrar mensaje y no insertar
           return render_template('index.html', errores={'correo': "Este correo ya está registrado."}, nombre=nombre, correo=correo)

        # Si no existe, insertar normalmente
        query = "INSERT INTO registro (nombre, correo, codigo, verificado) VALUES (%s, %s, %s, %s)"
        cursor.execute(query, (nombre, correo, codigo, False))
        conn.commit()

    except mysql.connector.Error as err:
        print(f"Error: {err}")
        return "Error al registrar en la base de datos."
    finally:
        cursor.close()
        conn.close()

    enviar_codigo(correo, codigo)
    return redirect(url_for('verificar', correo=correo))


@app.route('/verificar/<correo>', methods=['GET', 'POST'])
def verificar(correo):
    if request.method == 'POST':
        codigo_ingresado = request.form['codigo'].strip()
        try:
            conn = mysql.connector.connect(**db_config)
            cursor = conn.cursor(buffered=True)

            cursor.execute(
                "SELECT codigo, verificado FROM registro WHERE correo=%s ORDER BY id DESC LIMIT 1",
                (correo,)
            )
            fila = cursor.fetchone()

            if not fila:
                return render_template('verificar.html', correo=correo, error="No se encontró registro para este correo.")

            codigo_db, verificado = fila

            if verificado:
                return render_template('verificar.html', correo=correo, ok="Este correo ya está verificado.")

            if str(codigo_db) == codigo_ingresado:
                cursor.execute("UPDATE registro SET verificado=%s WHERE correo=%s", (True, correo))
                conn.commit()
                return render_template('success.html')  # 👈 aquí mostramos la página de éxito
            else:
                return render_template('verificar.html', correo=correo, error="Código incorrecto. Intenta nuevamente.")

        finally:
            try:
                cursor.close()
            except:
                pass
            conn.close()

    return render_template('verificar.html', correo=correo)

@app.route('/reenviar/<correo>', methods=['POST'])
def reenviar(correo):
    try:
        nuevo_codigo = str(random.randint(100000, 999999))
        conn = mysql.connector.connect(**db_config)
        cursor = conn.cursor()
        cursor.execute(
            "UPDATE registro SET codigo=%s, verificado=%s WHERE correo=%s",
            (nuevo_codigo, False, correo)
        )
        conn.commit()
        enviar_codigo(correo, nuevo_codigo)
        return render_template('verificar.html', correo=correo, ok="Hemos reenviado el código a tu correo.")
    except mysql.connector.Error as err:
        print(f"Error MySQL: {err}")
        return render_template('verificar.html', correo=correo, error="No se pudo reenviar el código.")
    finally:
        cursor.close()
        conn.close()

 

def enviar_notificaciones(correos, asunto, mensaje):
    remitente = "nubipa20022@gmail.com"
    password = "xegx rdcl nnfd jgtb"  # Usa App Password de Gmail

    for correo in correos:
        msg = MIMEMultipart()
        msg["From"] = remitente
        msg["To"] = correo
        msg["Subject"] = asunto
        msg.attach(MIMEText(mensaje, "plain"))

        with smtplib.SMTP("smtp.gmail.com", 587) as server:
            server.starttls()
            server.login(remitente, password)
            server.sendmail(remitente, correo, msg.as_string())


 
def get_db():
    return mysql.connector.connect(**db_config)


@app.route("/panel", methods=["GET", "POST"])
def panel():
    if "admin" not in session:
        return redirect(url_for("login"))

    db = get_db()
    cursor = db.cursor(dictionary=True)
    cursor.execute("SELECT correo FROM registro WHERE verificado = 1")
    correos = [row["correo"] for row in cursor.fetchall()]

    if request.method == "POST":
        asunto = request.form["asunto"]
        mensaje = request.form["mensaje"]

        enviar_notificaciones(correos, asunto, mensaje)
        cursor.close()
        db.close()
        return "Notificaciones enviadas"

    cursor.close()
    db.close()
    return render_template("panel.html", correos=correos)


@app.route("/login", methods=["GET", "POST"])
def login():
    if request.method == "POST":
        usuario = request.form["usuario"]
        password = request.form["password"]

        conn = mysql.connector.connect(**db_config)
        cursor = conn.cursor(dictionary=True)
        cursor.execute("SELECT * FROM admin WHERE usuario=%s", (usuario,))
        admin = cursor.fetchone()
        cursor.close()
        conn.close()

        if admin and check_password_hash(admin["password"], password):
            session["admin"] = usuario
            return redirect(url_for("panel"))
        else:
            return "Credenciales inválidas"

    # Caso GET → mostrar el formulario
    return render_template("login.html")


@app.route("/logout")
def logout():
    session.pop("admin", None)  # elimina la sesión del admin
    ##redirect(url_for("login"))
    return redirect(url_for("formulario"))  # 'formulario' es tu función que renderiza index.html


@app.route('/contacto', methods=['POST'])
def contacto():
    nombres = request.form['nombre']   # tu input se llama "nombre"
    correo = request.form['correo']
    mensaje = request.form.get('mensaje', '')  # opcional si agregas campo mensaje en el form

    errores = {}
    if not validar_nombre(nombres):
        errores['nombre'] = "Solo letras y espacios permitidos."
    if not validar_correo(correo):
        errores['correo'] = "Formato de correo inválido."

    if errores:
        return render_template('index.html', errores=errores, nombre=nombres, correo=correo, mensaje=mensaje)

    try:
        conn = mysql.connector.connect(**db_config)
        cursor = conn.cursor(dictionary=True)

        # 🔎 Verificar si el correo ya existe en contacto
        cursor.execute("SELECT * FROM contacto WHERE correo=%s", (correo,))
        existente = cursor.fetchone()

        if existente:
            return render_template(
                'index.html',
                errores={'correo': "Este correo ya está registrado."},
                nombre=nombres,
                correo=correo,
                mensaje=mensaje
            )

        # Si no existe, insertar normalmente en contacto
        query = "INSERT INTO contacto (nombres, correo, mensaje) VALUES (%s, %s, %s)"
        cursor.execute(query, (nombres, correo, mensaje))
        conn.commit()

    except mysql.connector.Error as err:
        print(f"Error: {err}")
        return "Error al registrar en la base de datos."
    finally:
        cursor.close()
        conn.close()

    # Aquí ya no necesitas código de verificación si solo guardas contacto
    return redirect(url_for('gracias'))  # redirige a una página de confirmación


if __name__ == '__main__':
    app.run(debug=True)

