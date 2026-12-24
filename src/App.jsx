import {
  createBrowserRouter,
  Navigate,
  Outlet,
  RouterProvider,
  ScrollRestoration,
} from "react-router-dom";
import Home from "./pages/Home";
import Product from "./product/Product";
import ComingSoon from "./pages/ComingSoon";

// Every page of the site is listed here (path -> page).
// Big pages are loaded lazily so the first load stays fast.

const industry = (load, exportName) => ({
  lazy: () => load().then((m) => ({ Component: m[exportName] })),
});

const solutionsSite = (route) => ({
  lazy: () =>
    import("./pages/SolutionsSite.jsx").then((m) => ({
      Component: () => <m.SolutionsSite route={route} />,
    })),
});

const roleSoon = (path, name) => ({
  path,
  element: (
    <ComingSoon
      lead={name}
      title={name}
      chip="Under development"
      accent="is under development."
      body="We’re putting the finishing touches on this page. In the meantime, explore Bubbl for Educational Institutions or talk to us about a pilot."
    />
  ),
});

const router = createBrowserRouter([
  {
    path: "/",
    HydrateFallback: () => null,
    element: (
      <>
        <Outlet />
        <ScrollRestoration />
      </>
    ),
    children: [
      // "/" is the bubbl-site landing page (src/product). "/product" jumps to its Product section.
      { index: true, Component: Product },
      { path: "product", element: <Navigate to="/#product" replace /> },
      // The earlier landing page, kept for reference
      { path: "classic", Component: Home },
      { path: "contact", ...solutionsSite("pilot") },
      { path: "solutions", ...solutionsSite("overview") },

      // Industry pages (Solutions menu > By industry)
      {
        path: "industries/manufacturing",
        ...industry(
          () => import("./pages/ManufacturingPage.jsx"),
          "ManufacturingPage",
        ),
      },
      {
        path: "industries/logistics",
        ...industry(() => import("./pages/LogisticsPage.jsx"), "LogisticsPage"),
      },
      {
        path: "industries/healthcare",
        ...industry(
          () => import("./pages/HealthcarePage.jsx"),
          "HealthcarePage",
        ),
      },
      {
        path: "industries/staffing-facilities",
        ...industry(() => import("./pages/StaffingPage.jsx"), "StaffingPage"),
      },
      {
        path: "industries/education",
        ...industry(() => import("./pages/EducationPage.jsx"), "EducationPage"),
      },
      {
        path: "industries/it-saas",
        ...industry(() => import("./pages/ItSaasPage.jsx"), "ItSaasPage"),
      },

      // Profession pages (Solutions menu > By profession) - placeholders on the live site too
      roleSoon("solutions/hr", "HR"),
      roleSoon("solutions/admin", "Admin"),
      roleSoon("solutions/it", "IT"),
      roleSoon("solutions/finance", "Finance"),

      {
        path: "resources",
        element: (
          <ComingSoon
            lead="The Resources hub"
            title="Resources"
            body="Guides, workflow examples and pilot playbooks are on their way. For now, explore Bubbl for Educational Institutions or talk to us about a pilot."
          />
        ),
      },
      {
        path: "company",
        element: (
          <ComingSoon
            lead="Our Company page"
            title="Company"
            body="We’re preparing the story behind Bubbl. Until then, explore Bubbl for Educational Institutions or talk to us about a pilot."
          />
        ),
      },
      {
        path: "*",
        element: (
          <ComingSoon
            lead="We can’t find that page."
            accent="Let’s get you back."
            chip="404"
            title="Page not found"
            body="The link may be out of date. Head back home, or book a pilot conversation with us."
          />
        ),
      },
    ],
  },
], {
    basename: import.meta.env.BASE_URL.replace(/\/$/, ""),
  },
);

export default function App() {
  return <RouterProvider router={router} />;
}
