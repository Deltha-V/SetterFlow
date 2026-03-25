from passlib.hash import pbkdf2_sha256

from app import create_app
from models import User, db

app = create_app()


def seed_database():
    with app.app_context():
        print("Iniciando seed...")

        admin_email = "admin@setterflow.com"

        if not User.query.filter_by(email=admin_email).first():
            admin = User(
                email=admin_email,
                password_hash=pbkdf2_sha256.hash("admin123"),
                role="admin",
            )
            db.session.add(admin)
            db.session.commit()
            print(f"Admin creado: {admin_email} / admin123")
        else:
            print(f"El usuario {admin_email} ya existe en la base de datos.")


if __name__ == "__main__":
    seed_database()