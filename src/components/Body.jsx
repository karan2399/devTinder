import Navbar from "./Navbar";
import { Outlet, useLocation, useNavigate } from "react-router";
import Footer from "./Footer";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { BASE_URL } from "../utils/constant";
import { addUser } from "../redux/slices/userSlice";

const PUBLIC_PATHS = [
  "/home",
  "/login",
  "/register",
  "/success",
  "/failure",
  "/premium/success",
  "/premium/failure",
];

const Body = () => {
  const user = useSelector((store) => store.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [isCheckingUser, setIsCheckingUser] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const fetchUser = async () => {
      if (PUBLIC_PATHS.includes(pathname)) {
        setIsCheckingUser(false);
        return;
      }

      if (user) {
        setIsCheckingUser(false);
        return;
      }

      setIsCheckingUser(true);
      try {
        const response = await axios.get(BASE_URL + "profile/view", {
          withCredentials: true,
        });
        if (isMounted) {
          dispatch(addUser(response.data));
        }
      } catch (err) {
        if (isMounted && err.response?.status === 401) {
          navigate("/home", { replace: true });
        }
      } finally {
        if (isMounted) {
          setIsCheckingUser(false);
        }
      }
    };

    fetchUser();
    return () => {
      isMounted = false;
    };
  }, [dispatch, navigate, pathname, user]);

  return (
    <div className="flex min-h-screen flex-col bg-base-200">
      <Navbar />
      <div className="flex flex-1 flex-col">
        {isCheckingUser ? (
          <div className="flex min-h-[60vh] flex-1 items-center justify-center px-4">
            <span className="loading loading-spinner loading-lg text-primary" />
          </div>
        ) : (
          <Outlet />
        )}
      </div>
      <Footer />
    </div>
  );
};

export default Body;
