import { UserRoleEnum } from "@infrastructure/apis/client";
import { useOwnUserHasRole } from "@infrastructure/hooks/useOwnUser";
import { useAppSelector } from "@application/store";
import { AppIntlProvider } from "@presentation/components/ui/AppIntlProvider";
import { ToastNotifier } from "@presentation/components/ui/ToastNotifier";
import { HomePage } from "@presentation/pages/HomePage";
import { LoginPage } from "@presentation/pages/LoginPage";
import { RegisterPage } from "@presentation/pages/RegisterPage";
import { UserFilesPage } from "@presentation/pages/UserFilesPage";
import { UsersPage } from "@presentation/pages/UsersPage";
import { TemplatesPage } from "@presentation/pages/TemplatesPage";
import { PreDesignedPage } from "@presentation/pages/PreDesignedPage";
import { MyOrdersPage } from "@presentation/pages/MyOrdersPage";
import { AdminPreDesignedPage } from "@presentation/pages/AdminPreDesignedPage";
import { AdminTemplatesPage } from "@presentation/pages/AdminTemplatesPage";
import { AdminOrdersPage } from "@presentation/pages/AdminOrdersPage";
import { AdminFeedbackPage } from "@presentation/pages/AdminFeedbackPage";
import { FeedbackPage } from "@presentation/pages/FeedbackPage";
import { PreDesignedDetailsPage } from "@presentation/pages/PreDesignedDetailsPage";
import { TemplateDetailsPage } from "@presentation/pages/TemplateDetailsPage";
import { CartPage } from "@presentation/pages/CartPage";
import { CheckoutPage } from "@presentation/pages/CheckoutPage";
import { Route, Routes } from "react-router-dom";
import { AppRoute } from "routes";

export function App() {
  const isAdmin = useOwnUserHasRole(UserRoleEnum.Admin);
  const loggedIn = useAppSelector(x => x.profileReducer.loggedIn);

  return <AppIntlProvider>
      <ToastNotifier />
      <Routes>
        <Route path={AppRoute.Index} element={<HomePage />} />
        <Route path={AppRoute.Login} element={<LoginPage />} />
        <Route path={AppRoute.Register} element={<RegisterPage />} />

        {/* Public catalog */}
        <Route path={AppRoute.Templates} element={<TemplatesPage />} />
        <Route path={AppRoute.PreDesigned} element={<PreDesignedPage />} />
        <Route path={AppRoute.PreDesignedDetails} element={<PreDesignedDetailsPage />} />
        <Route path={AppRoute.TemplateDetails} element={<TemplateDetailsPage />} />
        <Route path={AppRoute.Feedback} element={<FeedbackPage />} />

        {/* Cart is available even when logged out (localStorage) */}
        <Route path={AppRoute.Cart} element={<CartPage />} />

        {/* Client area */}
        {loggedIn && <Route path={AppRoute.Checkout} element={<CheckoutPage />} />}
        {loggedIn && <Route path={AppRoute.MyOrders} element={<MyOrdersPage />} />}

        {/* Admin only */}
        {isAdmin && <Route path={AppRoute.Users} element={<UsersPage />} />}
        {isAdmin && <Route path={AppRoute.UserFiles} element={<UserFilesPage />} />}
        {isAdmin && <Route path={AppRoute.AdminPreDesigned} element={<AdminPreDesignedPage />} />}
        {isAdmin && <Route path={AppRoute.AdminTemplates} element={<AdminTemplatesPage />} />}
        {isAdmin && <Route path={AppRoute.AdminOrders} element={<AdminOrdersPage />} />}
        {isAdmin && <Route path={AppRoute.AdminFeedback} element={<AdminFeedbackPage />} />}
      </Routes>
    </AppIntlProvider>;
}
