import React, {
  useEffect,
  useState
} from 'react';

import axios from 'axios';

import '../styles/Employee.css';

function EmployeeList() {

  const [employees, setEmployees] =
    useState([]);

  const [search, setSearch] =
    useState('');

  const token =
    localStorage.getItem('token');

  useEffect(() => {

    fetchEmployees();

  }, []);

  const fetchEmployees = async () => {

    try {

      const response = await axios.get(

        'http://127.0.0.1:5000/api/employees',

        {
          headers: {
            Authorization:
              `Bearer ${token}`
          }
        }

      );

      setEmployees(response.data);

    } catch (error) {

      console.log(error);

    }
  };

  const deleteEmployee =
    async (id) => {

      try {

        await axios.delete(

          `http://127.0.0.1:5000/api/employees/${id}`,

          {
            headers: {
              Authorization:
                `Bearer ${token}`
            }
          }

        );

        fetchEmployees();

      } catch (error) {

        console.log(error);

      }
    };

  const filteredEmployees =
    employees.filter((emp) =>

      emp.name
        .toLowerCase()
        .includes(
          search.toLowerCase()
        )

    );

  return (

    <div>

      <div className="employee-header">

        <h1>Employees</h1>

        <input
          type="text"
          placeholder="Search employee..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          className="search-input"
        />

      </div>

      <div className="employee-grid">

        {filteredEmployees.map((emp) => (

          <div
            className="employee-card"
            key={emp.id}
          >

            <h3>{emp.name}</h3>

            <p>{emp.email}</p>

            <p>{emp.department}</p>

            <p>{emp.role}</p>

            <h4>₹{emp.salary}</h4>

            <button
              className="delete-btn"
              onClick={() =>
                deleteEmployee(emp.id)
              }
            >
              Delete
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}

export default EmployeeList;