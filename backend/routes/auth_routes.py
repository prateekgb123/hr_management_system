from flask import Blueprint, request, jsonify

from config import conn, cursor

import bcrypt

from flask_jwt_extended import (
    create_access_token
)

auth_bp = Blueprint(
    'auth',
    __name__
)

@auth_bp.route('/signup', methods=['POST'])
def signup():

    data = request.json

    cursor.execute(
        'SELECT * FROM users WHERE email=%s',
        (data['email'],)
    )

    existing_user = cursor.fetchone()

    if existing_user:

        return jsonify({
            'message': 'User already exists'
        }), 400

    hashed_password = bcrypt.hashpw(
        data['password'].encode('utf-8'),
        bcrypt.gensalt()
    )

    cursor.execute(

        '''
        INSERT INTO users(name,email,password)
        VALUES(%s,%s,%s)
        ''',

        (
            data['name'],
            data['email'],
            hashed_password.decode('utf-8')
        )

    )

    conn.commit()

    return jsonify({
        'message': 'Signup successful'
    })

@auth_bp.route('/login', methods=['POST'])
def login():

    data = request.json

    cursor.execute(
        'SELECT * FROM users WHERE email=%s',
        (data['email'],)
    )

    user = cursor.fetchone()

    if not user:

        return jsonify({
            'message': 'Invalid Credentials'
        }), 400

    password_match = bcrypt.checkpw(

        data['password'].encode('utf-8'),

        user['password'].encode('utf-8')

    )

    if not password_match:

        return jsonify({
            'message': 'Invalid Credentials'
        }), 400

    token = create_access_token(
    identity=str(user['id'])
)

    return jsonify({

        'token': token,

        'user': {

            'id': user['id'],
            'name': user['name'],
            'email': user['email']

        }

    })