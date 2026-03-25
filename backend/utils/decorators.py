from functools import wraps

from flask import jsonify
from flask_jwt_extended import get_jwt


def admin_required(fn):
    @wraps(fn)
    def wrapper(*args, **kwargs):
        claims = get_jwt()
        if claims.get("role") == "admin":
            return fn(*args, **kwargs)

        return jsonify({"msg": "Acceso restringido: Se requieren permisos de administrador"}), 403

    return wrapper