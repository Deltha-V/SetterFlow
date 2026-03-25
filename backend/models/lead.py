from datetime import datetime, timezone

from . import db


class Lead(db.Model):
    __tablename__ = "leads"

    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(200), nullable=False)
    contact_link = db.Column(db.String(200), nullable=False)
    status = db.Column(db.String(20), nullable=False, default="backlog")
    priority = db.Column(db.Integer, nullable=False, default=2)
    notes = db.Column(db.Text, nullable=True)
    user_id = db.Column(db.Integer, db.ForeignKey("users.id"), nullable=True)

    setter = db.relationship("User", backref=db.backref("assigned_leads", lazy=True))
    created_at = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc))

    def __repr__(self):
        return f"<Lead {self.name} - Owner ID: {self.user_id}>"

    def serialize(self):
        return {
            "id": self.id,
            "name": self.name,
            "contact_link": self.contact_link,
            "status": self.status,
            "priority": self.priority,
            "notes": self.notes,
            "user_id": self.user_id,
            "setter_name": self.setter.email if self.setter else None,
            "created_at": self.created_at.isoformat() if self.created_at else None,
        }