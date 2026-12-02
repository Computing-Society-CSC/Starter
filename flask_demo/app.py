from flask import Flask, render_template

app = Flask(__name__)


@app.get("/")
def index():
    return render_template("index.html")


@app.get("/api/project")
def project():
    return {"summary": "Draw and share campus scenes."}
