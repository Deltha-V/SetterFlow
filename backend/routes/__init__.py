from .auth import auth_bp
from .admin import admin_bp
from .leads import setter_bp 

def register_blueprints(app):
    app.register_blueprint(auth_bp, url_prefix='/auth')
    app.register_blueprint(admin_bp, url_prefix='/admin')
    app.register_blueprint(setter_bp, url_prefix='/setter')