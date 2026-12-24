import { BrowserRouter, Route, Routes } from "react-router";
import Body from "./components/Body";
import Login from "./components/Login";
import Profile from "./components/Profile";
import { Provider } from "react-redux";
import appStore from "./redux/store/appStore";
import Feed from "./components/Feed";
import ConnectionsList from "./components/ConnectionsList";
import Requests from "./components/Requests";
import Register from "./components/Register";
import Home from "./components/Home";
import NotFound from "./components/NotFound";
import Premium from "./components/Premium";
import PaymentSuccess from "./components/PaymentSuccess";
import PaymentFailure from "./components/PaymentFailure";

function App() {
  return (
    <>
      <Provider store={appStore}>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Body />}>
              <Route path="/" element={<Feed />} />
              <Route path="/home" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/connections" element={<ConnectionsList />} />
              <Route path="/requests" element={<Requests />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/premium" element={<Premium />} />
              <Route path="/success" element={<PaymentSuccess />} />
              <Route path="/failure" element={<PaymentFailure />} />
              <Route path="/premium/success" element={<PaymentSuccess />} />
              <Route path="/premium/failure" element={<PaymentFailure />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </Provider>
    </>
  );
}

export default App;
