from models import Lead


def save_lead_to_db(data):
    return Lead(
        name=data.get("name"),
        contact_link=data.get("contact_link"),
        notes=data.get("notes", ""),
        user_id=data.get("user_id") # Puede ser None
    )