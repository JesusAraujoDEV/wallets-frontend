import { Suspense } from "react";
import { lazyWithTimeout as lazy } from "@/lib/lazyWithTimeout";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import SidebarLayout from "@/components/layout/SidebarLayout";
import { ThemeProvider } from "@/components/theme-provider";
import RequireAuth from "@/components/RequireAuth";
import GlobalLoadingBar from "@/components/GlobalLoadingBar";
import { RoutedContent } from "@/components/RoutedContent";

// Route-level code splitting: each page ships as its own chunk, fetched on
// navigation instead of bloating the single main bundle (was ~2.5MB).
const Index = lazy(() => import("./pages/Index"));
const Login = lazy(() => import("./pages/Login"));
const TelegramLogin = lazy(() => import("./pages/TelegramLogin"));
const ForgotPassword = lazy(() => import("./pages/ForgotPassword"));
const ResetPassword = lazy(() => import("./pages/ResetPassword"));
const Transactions = lazy(() => import("./pages/Transactions"));
const Categories = lazy(() => import("./pages/Categories"));
const CategoryGroups = lazy(() => import("./pages/CategoryGroups"));
const Accounts = lazy(() => import("./pages/Accounts"));
const Budgets = lazy(() => import("./pages/Budgets"));
const Debts = lazy(() => import("./pages/Debts"));
const Rates = lazy(() => import("./pages/Rates"));
const Statistics = lazy(() => import("./pages/Statistics"));
const SavingsGoals = lazy(() => import("./pages/SavingsGoals"));
const SavingsGoalDetail = lazy(() => import("./pages/SavingsGoalDetail"));
const CalendarView = lazy(() => import("./pages/CalendarView"));
const Subscriptions = lazy(() => import("./pages/Subscriptions"));
const Profile = lazy(() => import("./pages/Profile"));
const NotFound = lazy(() => import("./pages/NotFound"));
const Privacy = lazy(() => import("./pages/Privacy"));

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem storageKey="platica-theme">
      <TooltipProvider>
        <GlobalLoadingBar />
        <Toaster />
        <Sonner />
        {/* useTransitions={false}: react-router v7 wraps the history-listener
            location update in React.startTransition by default. On a page with
            high-frequency state updates in flight (the dashboard's data fetches
            resolving, polling, loading bar), that low-priority transition gets
            starved and never commits — the URL changes but the Router's location
            stays put, so the Outlet keeps rendering the old page until a full
            reload. Making the location update synchronous removes the hazard. */}
        <BrowserRouter useTransitions={false}>
          <RoutedContent>
            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
                <Route path="/reset-password" element={<ResetPassword />} />
                <Route path="/telegram-login" element={<TelegramLogin />} />
                <Route path="/privacidad" element={<Privacy />} />
                <Route
                  element={
                    <RequireAuth>
                      <SidebarLayout />
                    </RequireAuth>
                  }
                >
                  <Route index element={<Index />} />
                  <Route path="dashboard" element={<Navigate to="/" replace />} />
                  <Route path="transactions" element={<Transactions />} />
                  <Route path="subscriptions" element={<Subscriptions />} />
                  <Route path="categories" element={<Categories />} />
                  <Route path="category-groups" element={<CategoryGroups />} />
                  <Route path="accounts" element={<Accounts />} />
                  <Route path="budgets" element={<Budgets />} />
                  <Route path="debts" element={<Debts />} />
                  <Route path="rates" element={<Rates />} />
                  <Route path="statistics" element={<Statistics />} />
                  <Route path="savings" element={<Navigate to="/savings-goals" replace />} />
                  <Route path="savings-goals" element={<SavingsGoals />} />
                  <Route path="savings-goals/:id" element={<SavingsGoalDetail />} />
                  <Route path="calendar" element={<CalendarView />} />
                  <Route path="profile" element={<Profile />} />
                </Route>
                {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                <Route path="*" element={<NotFound />} />
              </Routes>
          </RoutedContent>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
