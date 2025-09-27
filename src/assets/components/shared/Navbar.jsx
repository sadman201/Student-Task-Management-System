import { Link } from "react-router";
import Container from "../global/Container";

const Navbar = () => {
  const items = [
    {
      name: "Home",
      path: "/home",
    },
    {
      name: "Tasks",
      path: "/tasks",
    },
    {
      name: "Completed",
      path: "/completed",
    },
    {
      name: "About",
      path: "/about",
    },
  ];

  return (
    <Container>
      <div className="navbar bg-base-100 ">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu   menu-sm space-y-3  font-medium dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-5 shadow"
            >
              {items?.map((items, index) => (
                <li key={index}>
                  <Link to={items.path}>{items.name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <a className="btn btn-ghost text-xl font-bold">
            <span className="text-[#FE1C55]">Students</span>{" "}
            <span className="text-[#00BA7B]">Tasks</span>
          </a>
        </div>
        <div className="navbar-center  hidden lg:flex">
          <ul className="menu menu-horizontal  space-x-7 font-bold px-1">
            {items?.map((items, index) => (
              <li key={index}>
                <Link to={items.path}>{items.name}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="navbar-end">
          <Link
            to={`/sign-up`}
            className="btn bg-[#FFBC3B] text-white font-serif"
          >
            Task Form
          </Link>
        </div>
      </div>
    </Container>
  );
};

export default Navbar;
