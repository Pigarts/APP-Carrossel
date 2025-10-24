import { Carousel } from "@renderer/pages/carrossel";
import { Manager } from "@renderer/pages/manager";
import { createHashRouter, RouterProvider } from "react-router-dom";

const router = createHashRouter([
  {
    path: "/",
    Component: Manager,
  },
  {
    path: "/display",
    Component: Carousel,
  },
]);

export const Router = () => {
  return <RouterProvider router={router} />;
};
