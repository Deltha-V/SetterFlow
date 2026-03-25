from flask import Blueprint, jsonify, request
from flask_jwt_extended import get_jwt_identity, jwt_required
from sqlalchemy import or_

from models import Lead, db

setter_bp = Blueprint("setter", __name__)


@setter_bp.route("/leads", methods=["GET"])
@jwt_required()
def get_leads():
    current_user_id = get_jwt_identity()

    leads_objects = (
        Lead.query.filter(or_(Lead.user_id == current_user_id, Lead.user_id.is_(None)))
        .order_by(Lead.created_at.desc())
        .all()
    )

    leads_serialized = [lead.serialize() for lead in leads_objects]

    return jsonify({"msg": "Leads obtenidos con exito", "leads": leads_serialized}), 200


@setter_bp.route("/lead/<int:id>/", methods=["PUT"])
@jwt_required()
def update_leads(id):
    lead = Lead.query.get(id)
    current_user_id = int(get_jwt_identity())

    if not lead:
        return jsonify({"msg": "Lead no encontrado"}), 404

    if lead.user_id is not None and lead.user_id != current_user_id:
        return jsonify({"msg": "No tienes permiso para editar este lead"}), 403

    data = request.get_json(silent=True) or {}

    if lead.user_id is None:
        lead.user_id = current_user_id
        lead.status = "in_progress"

    if "status" in data:
        lead.status = data["status"]
    if "priority" in data:
        lead.priority = data["priority"]
    if "notes" in data:
        lead.notes = data["notes"]

    try:
        db.session.commit()
        return jsonify({"msg": "Lead actualizado y asignado correctamente"}), 200
    except Exception as exc:
        db.session.rollback()
        return jsonify({"msg": "Error al actualizar", "error": str(exc)}), 500