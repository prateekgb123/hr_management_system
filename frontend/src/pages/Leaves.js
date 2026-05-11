import React from 'react';

function Leaves() {
  const leaveRequests = [
    {
      id: 1,
      name: 'John Doe',
      reason: 'Medical Leave',
      status: 'Pending'
    },
    {
      id: 2,
      name: 'Sarah Smith',
      reason: 'Vacation',
      status: 'Approved'
    }
  ];

  return (
    <div>
      <h1>Leave Requests</h1>

      <div className="employee-grid">
        {leaveRequests.map((leave) => (
          <div className="employee-card" key={leave.id}>
            <h3>{leave.name}</h3>
            <p>{leave.reason}</p>
            <p>Status: {leave.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Leaves;