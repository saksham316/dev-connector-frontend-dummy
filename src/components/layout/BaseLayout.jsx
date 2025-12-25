import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

const BaseLayout = () => {
  return (
    <div className="h-screen flex flex-col overflow-y-auto overflow-x-hidden">
      <Navbar />
      <div className="flex-1 p-5">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
};

export default BaseLayout;
