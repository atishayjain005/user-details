import { Link, useLocation } from "react-router-dom";
import Navbar from "../Navbar/Navbar";

export default function Layout({ children }) {
  const { pathname } = useLocation();
  const chartPage = pathname.replace(/\/$/, "") === "/page-two";
  return <>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <Navbar button={<Link className="btn btn-light" to={chartPage ? "/" : "/page-two"}>
      {chartPage ? "View user table" : "View salary chart"}
    </Link>} />
    <main id="main-content" tabIndex="-1" className="container py-5">{children}</main>
  </>;
}
