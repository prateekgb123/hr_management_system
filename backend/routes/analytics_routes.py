from flask import Blueprint, jsonify

from models.employee_model import Employee

analytics_bp = Blueprint(
    'analytics',
    __name__
)

@analytics_bp.route('/analytics')
def analytics():

    employees = Employee.query.all()

    total_employees = len(employees)

    total_salary = sum(
        emp.salary for emp in employees
    )

    present = len([
        emp for emp in employees
        if emp.attendance == 'Present'
    ])

    absent = len([
        emp for emp in employees
        if emp.attendance == 'Absent'
    ])

    return jsonify({

        'employees': total_employees,
        'salary': total_salary,
        'present': present,
        'absent': absent

    })