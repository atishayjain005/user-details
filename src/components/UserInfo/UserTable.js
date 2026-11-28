import useUsers from "../../data/useUsers";
import DataState from "../../data/DataState";

export default function UserTable() {
  const result = useUsers();
  return <section aria-labelledby="users-heading">
    <h1 id="users-heading">User table</h1>
    <p>Existing repository dataset. Salary currency and reporting period are not specified.</p>
    <DataState {...result} />
    {!!result.users.length && <div className="table-scroll" role="region" aria-label="User details table; scroll horizontally on small screens" tabIndex="0">
      <table className="table table-light table-striped">
        <caption>{result.users.length} records from the bundled dataset</caption>
        <thead><tr>{['No.', 'First name', 'Last name', 'Email', 'Salary'].map(label => <th scope="col" key={label}>{label}</th>)}</tr></thead>
        <tbody>{result.users.map((user, index) => <tr key={index}>
          <th scope="row">{index + 1}</th><td>{user.first_name}</td><td>{user.last_name}</td>
          <td className="email-cell">{user.email}</td><td className="salary-cell">{user.salary.toLocaleString('en-US')}</td>
        </tr>)}</tbody>
      </table>
    </div>}
  </section>;
}
