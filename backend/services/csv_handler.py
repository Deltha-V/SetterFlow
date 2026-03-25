import pandas as pd

from models import db
from .lead_service import save_lead_to_db


def import_leads_from_csv(file):
    df = pd.read_csv(file)
    df.columns = df.columns.str.strip().str.lower()

    leads_creados = 0
    for _, row in df.iterrows():
        new_lead = save_lead_to_db(row.to_dict())
        db.session.add(new_lead)
        leads_creados += 1

    db.session.commit()
    return leads_creados