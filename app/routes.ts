import { type RouteConfig, index, route } from "@react-router/dev/routes";



export default [
  index("routes/home.tsx"),              // Home page
  route("/auth", "routes/auth.tsx"),     // Sign in page
] satisfies RouteConfig;