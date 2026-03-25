from flask import Blueprint, jsonify, request
from flask_jwt_extended import create_access_token

from models import User, db

auth_bp = Blueprint("auth", __name__)


@auth_bp.route("/register", methods=["POST"])
def register():
    data = request.get_json(silent=True) or {}
    email = data.get("email")
    password = data.get("password")

    if not email or not password:
        return jsonify({"msg": "Complete todos los campos requeridos"}), 400

    user_exists = User.query.filter_by(email=email).first()
    if user_exists:
        return jsonify({"msg": "Email ya registrado"}), 400

    new_user = User(email=email)
    new_user.set_password(password)

    db.session.add(new_user)
    db.session.commit()

    return jsonify({"msg": "Cuenta creada con exito"}), 201


@auth_bp.route("/login", methods=["POST"])
def login():
    data = request.get_json(silent=True) or {}
    email = data.get("email")
    password = data.get("password")

    if not email or not password:
        return jsonify({"msg": "Credenciales invalidas"}), 401

    user = User.query.filter_by(email=email).first()

    if user and user.check_password(password):
        token = create_access_token(
            identity=str(user.id),
            additional_claims={"role": user.role},
        )
        return jsonify(
            {
                "access_token": token,
                "role": user.role,
                "msg": "Sesion iniciada",
            }
        ), 200

    return jsonify({"msg": "Credenciales invalidas"}), 401