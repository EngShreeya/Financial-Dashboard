import { BrowserRouter, Routes, Route } from "react-router-dom";

import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";
import DashboardPage from "../pages/DashboardPage";
import TransactionsPage from "../pages/TransactionsPage";
import PrivateRoute from "./PrivateRoute";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />

        <Route path="/register" element={<RegisterPage />} />

        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <DashboardPage />
             
            </PrivateRoute>
          }

        />
        <Route
  path="/transactions"
  element={
    <PrivateRoute>
      <TransactionsPage />
    </PrivateRoute>
  }
/>
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;