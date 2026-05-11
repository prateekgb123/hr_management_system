from flask import Blueprint, request, jsonify

from config import conn, cursor

from flask_jwt_extended import (
    jwt_required
)

employee_bp = Blueprint(
    'employee',
    __name__
)

# GET EMPLOYEES
@employee_bp.route('/employees', methods=['GET'])
@jwt_required()
def get_employees():

    cursor.execute(
        'SELECT * FROM employees'
    )

    employees = cursor.fetchall()

    return jsonify(employees)

# ADD EMPLOYEE
@employee_bp.route('/employees', methods=['POST'])
@jwt_required()
def add_employee():

    data = request.json

    cursor.execute(

        '''
        INSERT INTO employees
        (name,email,department,role,salary,attendance)

        VALUES(%s,%s,%s,%s,%s,%s)
        ''',

        (
            data['name'],
            data['email'],
            data['department'],
            data['role'],
            data['salary'],
            'Present'
        )

    )

    conn.commit()

    return jsonify({
        'message': 'Employee Added'
    })

# DELETE EMPLOYEE
@employee_bp.route('/employees/<int:id>', methods=['DELETE'])
@jwt_required()
def delete_employee(id):

    cursor.execute(
        'DELETE FROM employees WHERE id=%s',
        (id,)
    )

    conn.commit()

    return jsonify({
        'message': 'Employee Deleted'
    })

# UPDATE ATTENDANCE
@employee_bp.route(
    '/attendance/<int:id>',
    methods=['PUT']
)
@jwt_required()
def update_attendance(id):

    data = request.json

    cursor.execute(

        '''
        UPDATE employees
        SET attendance=%s
        WHERE id=%s
        ''',

        (
            data['attendance'],
            id
        )

    )

    conn.commit()

    return jsonify({
        'message': 'Attendance Updated'
    })