import React, {
  useEffect,
  useState
} from 'react';

import axios from 'axios';

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis
} from 'recharts';

import '../styles/Dashboard.css';

function Analytics() {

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

  // DEPARTMENT COUNT

  const departments = {};

  employees.forEach((emp) => {

    departments[emp.department] =
      (departments[emp.department] || 0) + 1;

  });

  const pieData = Object.keys(
    departments
  ).map((dept) => ({

    name: dept,
    value: departments[dept]

  }));

  // SALARY DATA

  const salaryData = employees.map(
    (emp) => ({

      name: emp.name,
      salary: emp.salary

    })
  );

  const COLORS = [
    '#3b82f6',
    '#10b981',
    '#f59e0b',
    '#ef4444',
    '#8b5cf6'
  ];

  return (

    <div>

      <h1>Analytics</h1>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns:
            '1fr 1fr',
          gap: '30px',
          marginTop: '30px'
        }}
      >

        {/* PIE CHART */}

        <div className="chart-card">

          <h3>
            Department Distribution
          </h3>

          <ResponsiveContainer
            width="100%"
            height={350}
          >

            <PieChart>

              <Pie
                data={pieData}
                dataKey="value"
                outerRadius={120}
                label
              >

                {pieData.map(
                  (entry, index) => (

                    <Cell
                      key={index}
                      fill={
                        COLORS[
                          index %
                          COLORS.length
                        ]
                      }
                    />

                  )
                )}

              </Pie>

              <Tooltip />

            </PieChart>

          </ResponsiveContainer>

        </div>

        {/* BAR CHART */}

        <div className="chart-card">

          <h3>
            Employee Salaries
          </h3>

          <ResponsiveContainer
            width="100%"
            height={350}
          >

            <BarChart data={salaryData}>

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

export default Analytics;