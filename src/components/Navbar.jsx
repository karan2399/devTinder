import { useDispatch, useSelector } from "react-redux";
import { removeUser } from "../redux/slices/userSlice";
import { Link, useNavigate } from "react-router";
import axios from "axios";
import { BASE_URL } from "../utils/constant";

const Navbar = () => {
  const user = useSelector((store) => store.user);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogout = async () => {
    try {
      const data = await axios.post(
        BASE_URL + "logout",
        {},
        {
          withCredentials: true,
        },
      );
      if (data) {
        dispatch(removeUser());
        navigate("/login");
      }
    } catch (err) {
      // TODO Navigate to Error Page
    }
  };
  return (
    <header className="navbar sticky top-0 z-40 border-b border-base-300 bg-base-100/95 px-4 shadow-sm backdrop-blur sm:px-6 lg:px-8">
      <div className="flex-1">
        <Link
          to={user ? "/" : "/home"}
          className="text-xl font-extrabold tracking-tight sm:text-2xl">
          <span className="text-primary">Dev</span>
          <span className="text-secondary">Tinder</span>
        </Link>
      </div>
      {user && (
        <div className="flex min-w-0 items-center gap-1 sm:gap-3">
          <p className="hidden max-w-40 truncate text-sm sm:block">
            Welcome,{" "}
            <Link
              to="/profile"
              className="font-semibold text-primary hover:underline">
              {user?.firstName}
            </Link>
          </p>

          <div className="dropdown dropdown-end ml-1 sm:ml-2">
            <div
              tabIndex={0}
              role="button"
              aria-label="Open account menu"
              className="btn btn-ghost btn-circle avatar">
              <div className="w-10 rounded-full bg-primary/10">
                <img
                  alt={`${user.firstName || "User"} profile`}
                  src={user.photoUrl}
                />
              </div>
            </div>
            <ul
              tabIndex={-1}
              className="menu menu-sm dropdown-content z-50 mt-3 w-52 rounded-box border border-base-300 bg-base-100 p-2 shadow-xl">
              <li>
                <Link to="/profile" className="justify-between">
                  Profile
                  <span className="badge">New</span>
                </Link>
              </li>
              <li>
                <Link to="/connections">Connections</Link>
              </li>
              <li>
                <Link to="/requests">Requests</Link>
              </li>
              <li>
                <Link to="/premium" className="justify-between">
                  Premium
                  <span className="badge badge-accent badge-sm">NEW</span>
                </Link>
              </li>
              <li>
                <a onClick={handleLogout}>Logout</a>
              </li>
            </ul>
          </div>
        </div>
      )}
      {!user && (
        <div className="flex items-center gap-2">
          <Link to="/login" className="btn btn-ghost btn-sm sm:btn-md">
            Login
          </Link>
          <Link to="/register" className="btn btn-primary btn-sm sm:btn-md">
            Register
          </Link>
        </div>
      )}
    </header>
  );
};

export default Navbar;
