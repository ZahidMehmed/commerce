import { Link } from "react-router-dom";

function TopBar() {
  return (
    <div className="bg-orange-500 text-white text-[10px] sm:text-xs md:text-sm px-3 sm:px-6 md:px-10 py-2 flex justify-end gap-2 sm:gap-4 md:gap-6">
      <a href="#">SAVE MORE ON APP</a>
      <a href="#">SELL ON DARAZ</a>
      <a href="#">HELP & SUPPORT</a>
      {/* <Link to={"/login"}>LOGIN</Link> */}
      {/* <Link to={"/signup"}>SiGN UP</Link> */}

<Link to="/login-form">Login</Link>
<Link to="/signup-form">Sign Up</Link>

      {/* <Link to={"/form"}>Form</Link> */}
      {/* <Link to={"/productsForm"}>ProdcutsForm</Link> */}





    </div>
  );
}

export default TopBar;
