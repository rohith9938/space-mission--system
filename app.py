from flask import Flask, render_template

app = Flask(__name__)

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/login")
def login():
    return render_template("login.html")

@app.route("/dashboard")
def dashboard():
    return render_template("dashboard.html")

@app.route("/astronauts")
def astronauts():
    return render_template("astronauts.html")

@app.route("/mission")
def mission():
    return render_template("mission.html")

@app.route("/spacecraft")
def spacecraft():
    return render_template("spacecraft.html")

@app.route("/status")
def status():
    return render_template("status.html")

if __name__ == "__main__":
    app.run(debug=True)
