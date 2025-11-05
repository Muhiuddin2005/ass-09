import { createBrowserRouter } from "react-router";
import SignUp from "../components/SignUp";
import LogIn from "../components/LogIn";
import Plants from "../components/Plants";
import MyProfile from "../components/MyProfile";
import Home from "../components/Home";
import MainLayout from "../layout/MainLayout";
import PrivateRoute from "../privateRoute/PrivateRoute"
import Details from "../components/Details";
import ErrorPage from "../components/ErrorPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "/plants",
        element: <Plants />,
      },
      {
        path: "/myProfile",
        element: (
          <PrivateRoute>
            <MyProfile />
          </PrivateRoute>
        ),
      },
      {
        path: "/logIn",
        element: <LogIn />,
      },
      {
        path: "/signUp",
        element: <SignUp />,
      },
      {
        path: "/details/:id",
        element: <PrivateRoute> <Details /></PrivateRoute>,
      },
      {
        path: '*',
        element: <ErrorPage />
      },

    ],
  },
]);