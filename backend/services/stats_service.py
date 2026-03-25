from sqlalchemy import func

from models import Lead, User, db


def get_admin_summary():
    status_counts = db.session.query(Lead.status, func.count(Lead.id)).group_by(Lead.status).all()
    setter_counts = db.session.query(User.email, func.count(Lead.id)).join(Lead).group_by(User.email).all()
    pool_count = Lead.query.filter_by(user_id=None).count()

    return {
        "by_status": dict(status_counts),
        "by_setter": dict(setter_counts),
        "pool_leads": pool_count,
        "total_leads": Lead.query.count(),
    }