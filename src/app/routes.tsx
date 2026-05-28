import { createBrowserRouter } from "react-router";
import { Root } from "@/app/components/root";
import { Home } from "@/app/pages/home";
import { Login } from "@/app/pages/login";
import { Register } from "@/app/pages/register";
import { Assessment } from "@/app/pages/assessment";
import { Results } from "@/app/pages/results";
import { Resources } from "@/app/pages/resources";
import { History } from "@/app/pages/history";
import { Professionals } from "@/app/pages/professionals";
import { Chatbot } from "@/app/pages/chatbot";
import { Dashboard } from "@/app/pages/dashboard";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "login", Component: Login },
      { path: "register", Component: Register },
      { path: "assessment", Component: Assessment },
      { path: "results", Component: Results },
      { path: "resources", Component: Resources },
      { path: "history", Component: History },
      { path: "professionals", Component: Professionals },
      { path: "chatbot", Component: Chatbot },
      { path: "dashboard", Component: Dashboard },
    ],
  },
]);