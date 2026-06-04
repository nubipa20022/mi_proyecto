from flask import Flask, request, render_template, redirect
import mysql.connector
import re

app = Flask(__name__)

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

def validar_telefono(telefono):
    return bool(re.fullmatch(r"\d{1,15}", telefono))

@app.route('/')
def formulario():
    return render_template('form.html', errores={}, nombre='', apellido='', correo='', telefono='', acepto=0)

@app.route('/registrar', methods=['POST'])
def registrar():
    nombre = request.form['nombre']
    apellido = request.form['apellido']
    correo = request.form['correo']
    telefono = request.form['telefono']
    acepto = 1 if 'acepto_registro' in request.form else 0

    errores = {}

    if not validar_nombre(nombre):
        errores['nombre'] = "Solo letras y espacios permitidos."
    if not validar_nombre(apellido):
        errores['apellido'] = "Solo letras y espacios permitidos."
    if not validar_correo(correo):
        errores['correo'] = "Formato de correo inválido."
    if not validar_telefono(telefono):
        errores['telefono'] = "Solo números, máximo 15 dígitos."

    if errores:
        return render_template('form.html', errores=errores, nombre=nombre, apellido=apellido, correo=correo, telefono=telefono, acepto=acepto)

    try:
        conn = mysql.connector.connect(**db_config)
        cursor = conn.cursor()
        query = """
            INSERT INTO registro (nombre, apellido, correo, telefono, acepto_registro)
            VALUES (%s, %s, %s, %s, %s)
        """
        cursor.execute(query, (nombre, apellido, correo, telefono, acepto))
        conn.commit()
    except mysql.connector.Error as err:
        print(f"Error: {err}")
        return "Error al registrar en la base de datos."
    finally:
        cursor.close()
        conn.close()

    return redirect('/')

if __name__ == '__main__':
    app.run(debug=True)
