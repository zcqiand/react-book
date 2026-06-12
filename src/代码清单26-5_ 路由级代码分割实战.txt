import { Suspense, lazy } from "react";
import { createBrowserRouter, RouterProvider } from "react-router";
import type { RouteObject } from "react-router";

const HomePage = lazy(() => import("./pages/HomePage"));
const UserPage = lazy(() => import("./pages/UserPage"));
const AnalyticsPage = lazy(() => import("./pages/AnalyticsPage"));
const SettingsPage = lazy(() => import("./pages/SettingsPage"));

function PageFallback() {
  return (
    <div className="flex items-center justify-center h-screen">
      <div className="text-gray-400 text-lg">页面加载中...</div>
    </div>
  );
}

const routes: RouteObject[] = [
  {
    path: "/",
    element: (
      <Suspense fallback={<PageFallback />}>
        <HomePage />
      </Suspense>
    ),
  },
  {
    path: "/users",
    element: (
      <Suspense fallback={<PageFallback />}>
        <UserPage />
      </Suspense>
    ),
  },
  {
    path: "/analytics",
    element: (
      <Suspense fallback={<PageFallback />}>
        <AnalyticsPage />
      </Suspense>
    ),
  },
  {
    path: "/settings",
    element: (
      <Suspense fallback={<PageFallback />}>
        <SettingsPage />
      </Suspense>
    ),
  },
];

const router = createBrowserRouter(routes);

export default function App() {
  return <RouterProvider router={router} />;
}