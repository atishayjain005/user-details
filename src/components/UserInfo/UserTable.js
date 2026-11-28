import React from "react";
import useUsers from "../../data/useUsers";
import DataState from "../../data/DataState";

export default function UserTable() {
  const result = useUsers();
  const { users: state } = result;
  if (result.loading || result.error || !state.length) return <DataState {...result} />;

  return (
    <div>
      {(
        <table className="table table-light border border-2 table-striped">
          <thead>
            <tr>
              <th>S.no.</th>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Email</th>
              <th>Salary</th>
            </tr>
          </thead>

          <tbody>
            {state.map((e, index) => {
              const { first_name, last_name, email, salary } = e;
              return (
                <tr key={index}>
                  <th>{index + 1}</th>
                  <td>{first_name}</td>
                  <td>{last_name}</td>
                  <td>{email}</td>
                  <td>{salary}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
}
