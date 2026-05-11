import React from 'react';
import '../styles/Employee.css';

function EmployeeCard({ employee }) {
  return (
    <div className="employee-card">
      <div className="employee-header">
        <img
          src="https://cdn-icons-png.flaticon.com/512/4140/4140048.png"
          alt="employee"
        />

        <div>
          <h3>{employee.name}</h3>
          <p>{employee.role}</p>
        </div>
      </div>

      <div className="employee-details">
        <p>
          <strong>Email:</strong> {employee.email}
        </p>

        <p>
          <strong>Department:</strong> {employee.department}
        </p>

        <p>
          <strong>Salary:</strong> ₹{employee.salary}
        </p>
      </div>
    </div>
  );
}

export default EmployeeCard;