import { Link, useLocation } from "react-router-dom";
import Navbar from "../Navbar/Navbar";

export default function Layout({ children }) {
  const { pathname } = useLocation();
  const chartPage = pathname.replace(/\/$/, "") === "/page-two";
  return <>
    <Navbar button={<Link className="btn btn-light" to={chartPage ? "/" : "/page-two"}>
      {chartPage ? "View user table" : "View salary chart"}
    </Link>} />
    <main id="main-content" className="container py-5">{children}</main>
  </>;
}
