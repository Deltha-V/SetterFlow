import os

from dotenv import load_dotenv
from flask import Flask
from flask_cors import CORS
from flask_jwt_extended import JWTManager

from models import db
from routes import register_blueprints

load_dotenv()


def create_app():
    app = Flask(__name__)
    CORS(app)

    app.config["SQLALCHEMY_DATABASE_URI"] = os.getenv("DATABASE_URL")
    app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False
    app.config["JWT_SECRET_KEY"] = os.getenv("JWT_SECRET_KEY", "tu_clave_secreta_super_segura")

    JWTManager(app)

    db.init_app(app)
    register_blueprints(app)

    with app.app_context():
        db.create_all()
        print("Base de datos verificada/creada con exito.")

    @app.route("/")
    def index():
        return {"message": "Setterflow API is running"}

    return app


if __name__ == "__main__":
    app = create_app()
    app.run(debug=True, port=5000)