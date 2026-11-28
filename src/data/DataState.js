export default function DataState({ loading, error, retry, users }) {
  if (loading) return <p role="status">Loading user data…</p>;
  if (error) return <div><p role="alert">{error}</p><button className="btn btn-dark" onClick={retry}>Try again</button></div>;
  if (!users.length) return <p role="status">No user data is available.</p>;
  return null;
}
