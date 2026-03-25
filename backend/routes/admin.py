from flask import Blueprint, jsonify, request
from flask_jwt_extended import jwt_required

from models import Lead, db
from services import get_admin_summary, import_leads_from_csv, save_lead_to_db
from utils import admin_required

admin_bp = Blueprint("admin", __name__)


@admin_bp.route("/lead", methods=["POST"])
@jwt_required()
@admin_required
def create_lead():
    data = request.get_json(silent=True) or {}

    if not data.get("name") or not data.get("contact_link"):
        return jsonify({"msg": "Faltan datos obligatorios (name, contact_link)"}), 400

    new_lead = save_lead_to_db(data)

    try:
        db.session.add(new_lead)
        db.session.commit()
        return jsonify({"msg": "Lead creada"}), 201
    except Exception as exc:
        db.session.rollback()
        return jsonify({"msg": "Error al crear lead", "error": str(exc)}), 500


@admin_bp.route("/leads", methods=["GET"])
@jwt_required()
@admin_required
def get_leads():
    leads_objects = Lead.query.order_by(Lead.created_at.desc()).all()
    leads_serialized = [lead.serialize() for lead in leads_objects]

    return jsonify({"msg": "Leads obtenidos con exito", "leads": leads_serialized}), 200


@admin_bp.route("/lead/<int:id>/", methods=["PUT"])
@jwt_required()
@admin_required
def update_leads(id):
    lead = Lead.query.get(id)
    if not lead:
        return jsonify({"msg": "Lead no encontrada"}), 404

    data = request.get_json(silent=True) or {}

    if "name" in data and data["name"] != lead.name:
        lead.name = data["name"]
    if "status" in data and data["status"] != lead.status:
        lead.status = data["status"]
    if "priority" in data and data["priority"] != lead.priority:
        lead.priority = data["priority"]
    if "notes" in data and data["notes"] != lead.notes:
        lead.notes = data["notes"]
    if "user_id" in data and data["user_id"] != lead.user_id:
        lead.user_id = data["user_id"]

    try:
        db.session.commit()
        return jsonify({"msg": "Lead actualizada"}), 200
    except Exception as exc:
        db.session.rollback()
        return jsonify({"msg": "Error al actualizar lead", "error": str(exc)}), 500


@admin_bp.route("/lead/<int:id>/", methods=["DELETE"])
@jwt_required()
@admin_required
def delete_lead(id):
    lead = Lead.query.get(id)

    if not lead:
        return jsonify({"msg": "Lead no encontrado"}), 404

    try:
        db.session.delete(lead)
        db.session.commit()
        return jsonify({"msg": f"Lead {id} eliminado correctamente"}), 200
    except Exception as exc:
        db.session.rollback()
        return jsonify({"msg": "Error al eliminar", "error": str(exc)}), 500


@admin_bp.route("/import-leads", methods=["POST"])
@jwt_required()
@admin_required
def import_leads():
    if "file" not in request.files:
        return jsonify({"msg": "No se subio ningun archivo"}), 400

    file = request.files["file"]
    if file.filename == "":
        return jsonify({"msg": "Nombre de archivo vacio"}), 400

    try:
        total = import_leads_from_csv(file)
        return jsonify({"msg": f"Exito: {total} leads importados correctamente"}), 201
    except Exception as exc:
        db.session.rollback()
        return jsonify({"msg": "Error al procesar el CSV", "error": str(exc)}), 500


@admin_bp.route("/summary", methods=["GET"])
@jwt_required()
@admin_required
def admin_summary():
    try:
        stats = get_admin_summary()
        return jsonify({"msg": "Resumen generado con exito", "stats": stats}), 200
    except Exception as exc:
        return jsonify({"msg": "Error al generar estadisticas", "error": str(exc)}), 500


@admin_bp.route("/leads/by-setter/<int:user_id>", methods=["GET"])
@jwt_required()
@admin_required
def get_leads_by_setter(user_id):
    leads_objects = Lead.query.filter_by(user_id=user_id).order_by(Lead.created_at.desc()).all()
    leads_serialized = [lead.serialize() for lead in leads_objects]

    return jsonify({"msg": f"Leads del setter {user_id} obtenidos", "leads": leads_serialized}), 200