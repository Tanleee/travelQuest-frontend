import React from "react";
import {
  Route,
  createBrowserRouter,
  createRoutesFromElements,
  RouterProvider,
  Outlet,
} from "react-router";

import Tours from "./pages/Tours";
import HomePage from "./pages/HomePage";
import TourDetails from "./pages/TourDetails";
import AuthPage from "./pages/AuthPage";
import PageNotFound from "./pages/PageNotFound";
import UserAccountPage from "./pages/UserAccountPage";
import About from "./pages/About";
import ResetPasswordPage from "./pages/ResetPasswordPage";
import Contact from "./pages/Contact";

import ProtectedRoute from "./components/ProtectedRoute";

import RootLayout from "./Layout/RootLayout";

import toursLoader from "./loaders/toursLoader";
import tourDetailsLoader from "./loaders/tourDetailsLoader";
import currentUserLoader from "./loaders/currentUserLoader";
import topToursLoader from "./loaders/toptoursLoader";
import bookingsLoader from "./loaders/bookingsLoader";

function App() {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" loader={currentUserLoader} id="root">
        {/* Routes CÓ ChatBox */}
        <Route element={<RootLayout />}>
          <Route index element={<HomePage />} loader={topToursLoader} />
          <Route path="tours">
            <Route index element={<Tours />} loader={toursLoader} />
            <Route
              path=":id"
              element={<TourDetails />}
              loader={tourDetailsLoader}
              errorElement={<PageNotFound />}
            />
          </Route>
          <Route
            path="user"
            element={
              <ProtectedRoute>
                <UserAccountPage />
              </ProtectedRoute>
            }
            loader={bookingsLoader}
            id="user"
          />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
        </Route>

        {/* Routes KHÔNG CÓ ChatBox */}
        <Route element={<RootLayout chatBox={false} />}>
          <Route path="auth" element={<AuthPage />} />
          <Route path="reset-password/:token" element={<ResetPasswordPage />} />
        </Route>

        <Route path="*" element={<PageNotFound />} />
      </Route>
    )
  );

  return <RouterProvider router={router} />;
}

export default App;
