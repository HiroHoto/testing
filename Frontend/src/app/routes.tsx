import { createBrowserRouter } from "react-router";
import { Login } from "./pages/login";
import { Register } from "./pages/register";
import { Home } from "./pages/home";
import { Shift } from "./pages/shift";
import { Profile } from "./pages/profile";
import { Issue } from "./pages/issue";
import { Receive } from "./pages/receive";
import { Return } from "./pages/return";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Login,
  },
  {
    path: "/register",
    Component: Register,
  },
  {
    path: "/home",
    Component: Home,
  },
  {
    path: "/shift",
    Component: Shift,
  },
  {
    path: "/profile",
    Component: Profile,
  },
  {
    path: "/issue",
    Component: Issue,
  },
  {
    path: "/receive",
    Component: Receive,
  },
  {
    path: "/return",
    Component: Return,
  },
]);