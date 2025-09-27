import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Mainlayout from "../layout/Mainlayout";
import Tasks from "../assets/components/Tasks";
import Completed from "../assets/components/Completed";
import About from "../assets/components/About";
import Home from "../assets/components/Home";
import SignUp from "../assets/components/SignUp";

 export const routes = createBrowserRouter ([
     {
    path: "/",
    element: <Mainlayout />,  
    children: [
    {
        index: true,
        element:<App />
    },
    {
        path:"/tasks",
        element:<Tasks />
    },
    {
        path:"/completed",
        element:<Completed />
    },
    {
        path:"/about",
        element:<About />
    },
    {
        path:"/home",
        element:<Home />
    },
    {
        path:"/sign-up",
        element:<SignUp />
    },
]
}
])