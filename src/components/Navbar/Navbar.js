import { Link } from "react-router-dom";
export default function Navbar({ button }) {
  return <nav className="navbar navbar-dark bg-dark" aria-label="Main navigation">
    <div className="container gap-3">
      <Link className="navbar-brand" to="/">User Details</Link>
      {button}
    </div>
  </nav>;
}
