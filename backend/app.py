from flask import Flask

from flask_cors import CORS

from flask_jwt_extended import (
    JWTManager
)

from dotenv import load_dotenv

import os

from routes.auth_routes import (
    auth_bp
)

from routes.employee_routes import (
    employee_bp
)

load_dotenv()

app = Flask(__name__)

app.config['JWT_SECRET_KEY'] = os.getenv(
    'JWT_SECRET_KEY'
)

CORS(app)

JWTManager(app)

app.register_blueprint(
    auth_bp,
    url_prefix='/api/auth'
)

app.register_blueprint(
    employee_bp,
    url_prefix='/api'
)

@app.route('/')
def home():

    return 'HRMS Backend Running'

if __name__ == '__main__':

    app.run(debug=True)