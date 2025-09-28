import { Children, StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import {
  createBrowserRouter,
  createRoutesFromElements,
  RouterProvider,
} from "react-router-dom";
import RootLayout from "./Layout/RootLayout.jsx";
import Home from "./Pages/Home/Home.jsx";
import About from "./Pages/About/About.jsx";
import Contact from "./Pages/Contact/Contact.jsx";
import Login from "./Pages/Login/Login.jsx";
import User from "./Pages/User/User.jsx";
import NotFound from "./Pages/NotFound/NotFound.jsx";
const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "about",
        element: <About />,
      },
      {   
          path: "contact",
          element: <Contact />,
      },
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "user/:userId",
        element: <User />,
      },
      {
        path: "*",
        element: <NotFound />,
      }
      
    ],
  },
]);

// const root = createBrowserRouter(createRoutesFromElements(
//   <Route path="/" element={<RootLayout />}>
//     <Route path="" element={<Home />} />
//     <Route path="about" element={<About />} />
//     <Route path="contact" element={<Contact />} />
//   </Route>
// ))
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
