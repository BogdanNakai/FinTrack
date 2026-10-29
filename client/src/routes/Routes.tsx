import "@/css/index.css";
import type { FC } from "react";
import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import ProtectedRoutes from "./ProtectedRoutes";
import LoginPage from "@/pages/auth/LoginPage";
import SignUpPage from "@/pages/auth/SignUpPage";
import ForgotPasswordPage from "@/pages/auth/ForgotPasswordPage";
import NotFoundPage from "@/pages/NotFoundPage";
import Loading from "@/layouts/Loading";

const TransactionsPage = lazy(
  () => import("@/pages/transactions/TransactionsPage"),
);
const ProfilePage = lazy(() => import("@/pages/profile/ProfilePage"));
const ReportsPage = lazy(() => import("@/pages/reports/ReportsPage"));
const GoalsPage = lazy(() => import("@/pages/goals/GoalsPage"));
const BudgetPage = lazy(() => import("@/pages/budget/BudgetPage"));
const DashboardPage = lazy(() => import("@/pages/dashboard/DashboardPage"));
const LegalPage = lazy(() => import("@/pages/legal/LegalPage"));

const RoutesComponent: FC = () => {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route path="/" element={<ProtectedRoutes />}>
          <Route index element={<DashboardPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/transactions" element={<TransactionsPage />} />
          <Route path="/reports" element={<ReportsPage />} />
          <Route path="/goals" element={<GoalsPage />} />
          <Route path="/budget" element={<BudgetPage />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Route>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/sign-up" element={<SignUpPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/privacy" element={<LegalPage page="privacy" />} />
        <Route path="/terms" element={<LegalPage page="terms" />} />
        <Route path="/contact" element={<LegalPage page="contact" />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
};

export default RoutesComponent;
