import React, {
  useEffect,
  useState
} from 'react';

import axios from 'axios';

import {
  BarChart,
  Bar,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip
} from 'recharts';

import '../styles/Dashboard.css';

function Dashboard() {

  const [employees, setEmployees] =
    useState([]);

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

  const totalPayroll =
    employees.reduce(

      (total, emp) =>
        total + Number(emp.salary),

      0
    );

  const chartData = [

    {
      name: 'Jan',
      salary: 40000
    },

    {
      name: 'Feb',
      salary: 60000
    },

    {
      name: 'Mar',
      salary: 80000
    },

    {
      name: 'Apr',
      salary: 90000
    }

  ];

  return (

    <div>

      <div className="dashboard-top">

        <div className="stat-card">

          <div>

            <h4>Total Payroll</h4>

            <h1>
              ₹{totalPayroll}
            </h1>

          </div>

        </div>

        <div className="stat-card">

          <div>

            <h4>Total Employees</h4>

            <h1>
              {employees.length}
            </h1>

          </div>

        </div>

      </div>

      <div className="chart-card">

        <h3>Payroll Breakdown</h3>

        <div
          style={{
            width: '100%',
            height: 350
          }}
        >

          <ResponsiveContainer>

            <BarChart data={chartData}>

              <XAxis dataKey="name" />

              <YAxis />

              <Tooltip />

              <Bar
                dataKey="salary"
                fill="#3b82f6"
              />

            </BarChart>

          </ResponsiveContainer>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;