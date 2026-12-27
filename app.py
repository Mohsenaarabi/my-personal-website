
from flask import Flask, render_template
from datetime import datetime

import data

app = Flask(__name__)

@app.route("/")
def home():

    return render_template(
        "index.html",
        name=data.name,
        job=data.job,
        education=data.education,
        experience=data.experience,
        skills=data.skills,
        year=datetime.now().year
    )


if __name__ == "__main__":
    app.run(debug=False)
