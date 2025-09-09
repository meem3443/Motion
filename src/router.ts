import { createRouter } from "@tanstack/react-router";
import { Route as rootRoute } from "./routes/__root.tsx";

export const routeTree = rootRoute.addChildren([]); //add routes

export const router = createRouter({ routeTree });
