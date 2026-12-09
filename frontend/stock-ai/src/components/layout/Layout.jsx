import { Outlet } from "react-router-dom";
import Topbar from "./Topbar.jsx";
import Footer from "./Footer.jsx";

export default function Layout() {
  return (
    <div className="app">
      <Topbar />
      <div className="app-body">
        <main className="main">
          <Outlet />
        </main>
      </div>
      <Footer />
    </div>
  );
}