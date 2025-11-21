import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import ProtectedRoutes from "./ProtectedRoutes";

import Home from "../pages/Home/Home";
import About from "../pages/About/About";
import Dashboard from "../pages/Dashboard/Dashboard";
import Login from "../pages/Login/Login";
import Signup from "../pages/Signup/Signup";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <Home />
      },
      {
        path: "about",
        element: <About />
      },
      {
        element: <ProtectedRoutes />,
        children: [
          {
            path: "dashboard",
            element: <Dashboard />
          },
          {
            path: "profile",
            element: <div>Profile Page</div>
          }
        ]
      }
    ]
  },

  // public pages
  {
    path: "/login",
    element: <Login />
  },
  {
    path: "/signup",
    element: <Signup />
  }
]);

export default router;
