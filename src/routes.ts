import { index, route, type RouteConfig } from "@react-router/dev/routes";

export default [
  index("pages/HomePage.tsx"),
  route("sobre", "pages/AboutPage.tsx"),
  route("projetos/:slug", "pages/ProjectPage.tsx"),
  route("*", "pages/NotFoundPage.tsx"),
] satisfies RouteConfig;
