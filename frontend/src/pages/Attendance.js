import React, {
  useEffect,
  useState
} from 'react';

import axios from 'axios';

import '../styles/Table.css';

function Attendance() {

  const [employees, setEmployees] =
    useState([]);

  const token =
    localStorage.getItem('token');

  useEffect(() => {

    fetchEmployees();

  }, []);

  const fetchEmployees = async () => {

    const res = await axios.get(
      'http://127.0.0.1:5000/api/employees',
      {
        headers: {
          Authorization:
            `Bearer ${token}`
        }
      }
    );

    setEmployees(res.data);
  };

  const updateAttendance =
    async (id, attendance) => {

      await axios.put(

        `http://127.0.0.1:5000/api/attendance/${id}`,

        { attendance },

        {
          headers: {
            Authorization:
              `Bearer ${token}`
          }
        }

      );

      fetchEmployees();
    };

  return (

    <div>

      <h1>Attendance Management</h1>

      <table>

        <thead>

          <tr>

            <th>Name</th>

            <th>Department</th>

            <th>Status</th>

            <th>Action</th>

          </tr>

        </thead>

        <tbody>

          {employees.map((emp) => (

            <tr key={emp.id}>

              <td>{emp.name}</td>

              <td>{emp.department}</td>

              <td>{emp.attendance}</td>

              <td>

                <button
                  className="present-btn"
                  onClick={() =>
                    updateAttendance(
                      emp.id,
                      'Present'
                    )
                  }
                >
                  Present
                </button>

                <button
                  className="absent-btn"
                  onClick={() =>
                    updateAttendance(
                      emp.id,
                      'Absent'
                    )
                  }
                >
                  Absent
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );
}

export default Attendance;