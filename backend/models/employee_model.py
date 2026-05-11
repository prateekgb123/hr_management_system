from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()

class Employee(db.Model):

    __tablename__ = 'employees'

    id = db.Column(
        db.Integer,
        primary_key=True
    )

    name = db.Column(db.String(100))

    email = db.Column(db.String(100))

    department = db.Column(db.String(100))

    role = db.Column(db.String(100))

    salary = db.Column(db.Integer)

    attendance = db.Column(
        db.String(20),
        default='Present'
    )