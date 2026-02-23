import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./pages/Home";
import MainApp from "./pages/MainApp";
import Templates from "./pages/templates";
import CreateTemplate from "./pages/CreateTemplate";

function App() {
  return <RouterProvider router={appRoutes} />;
}

const appRoutes = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/",
    element: <MainApp />,
    children: [
      {
        path: "/templates",
        element: <Templates />,
      },
      {
        path: "/templates/add",
        element: <CreateTemplate />,
      },
    ],
  },
]);
export default App;
