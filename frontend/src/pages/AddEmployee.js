import React, {
  useState
} from 'react';

import axios from 'axios';

import '../styles/Form.css';

function AddEmployee() {

  const [formData, setFormData] =
    useState({

      name: '',
      email: '',
      department: '',
      role: '',
      salary: ''

    });

  const token =
    localStorage.getItem('token');

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]:
        e.target.value

    });
  };

  const handleSubmit =
    async (e) => {

      e.preventDefault();

      try {

        await axios.post(

          'http://127.0.0.1:5000/api/employees',

          formData,

          {
            headers: {
              Authorization:
                `Bearer ${token}`
            }
          }

        );

        alert(
          'Employee Added Successfully'
        );

        setFormData({

          name: '',
          email: '',
          department: '',
          role: '',
          salary: ''

        });

      } catch (error) {

        console.log(error);

        alert(
          'Failed to add employee'
        );
      }
    };

  return (

    <div className="form-container">

      <form
        className="employee-form"
        onSubmit={handleSubmit}
      >

        <h1>Add Employee</h1>

        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="department"
          placeholder="Department"
          value={formData.department}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="role"
          placeholder="Role"
          value={formData.role}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="salary"
          placeholder="Salary"
          value={formData.salary}
          onChange={handleChange}
          required
        />

        <button type="submit">
          Add Employee
        </button>

      </form>

    </div>
  );
}

export default AddEmployee;