import { Outlet } from "react-router-dom";
import Navbar from "../../Componants/Navbar/Navbar";
import Footer from "../../Componants/Footer/Footer";

export default function Root() {
  return (
    <div>
      <div className="w-5/6 mx-auto">
        <Navbar />
        <Outlet />
      </div>
      <Footer />
    </div>
  );
}
