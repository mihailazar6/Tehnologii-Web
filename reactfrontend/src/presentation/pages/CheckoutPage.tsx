import { WebsiteLayout } from "presentation/layouts/WebsiteLayout";
import { Fragment, memo } from "react";
import { Box, Typography } from "@mui/material";
import { Seo } from "@presentation/components/ui/Seo";
import { FormattedMessage } from "react-intl";
import { useAppSelector } from "@application/store";
import { useNavigate } from "react-router-dom";
import { AppRoute } from "routes";
import { CheckoutForm } from "@presentation/components/forms/Checkout/CheckoutForm";

export const CheckoutPage = memo(() => {
    const items = useAppSelector(x => x.cartReducer.items);
    const navigate = useNavigate();

    return <Fragment>
        <Seo title="MobyLab Web App | Checkout" />
        <WebsiteLayout>
            <Box sx={{ padding: "20px 50px", maxWidth: 800, mx: "auto" }}>
                {items.length === 0 ? (
                    <Typography sx={{ py: 4, color: "text.secondary" }}>
                        <FormattedMessage id="globals.cartEmpty" />
                    </Typography>
                ) : (
                    <>
                        <Typography variant="h4" sx={{ mb: 3 }}>
                            <FormattedMessage id="globals.checkout" />
                        </Typography>
                        <CheckoutForm onComplete={() => navigate(AppRoute.MyOrders)} />
                    </>
                )}
            </Box>
        </WebsiteLayout>
    </Fragment>;
});
