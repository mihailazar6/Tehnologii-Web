import { WebsiteLayout } from "presentation/layouts/WebsiteLayout";
import { Fragment, memo } from "react";
import { Box, Button, Card, CardMedia, Chip, Stack, Typography } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import { Seo } from "@presentation/components/ui/Seo";
import { FormattedMessage, useIntl } from "react-intl";
import { useGetPreDesignedCap, getPreDesignedCapImageUrl } from "@infrastructure/apis/api-management";
import { DataLoadingContainer } from "@presentation/components/ui/LoadingDisplay";
import { useNavigate, useParams } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { AppRoute } from "routes";
import { useAppDispatch } from "@application/store";
import { addToCart } from "@application/state-slices";
import { toast } from "react-toastify";

export const PreDesignedDetailsPage = memo(() => {
    const { capId } = useParams<{ capId: string }>();
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const dispatch = useAppDispatch();
    const { formatMessage } = useIntl();
    const { data, isError, isLoading, queryKey } = useGetPreDesignedCap(capId);
    const cap = data?.response;
    const tryReload = () => queryClient.invalidateQueries({ queryKey: [queryKey], type: "all" });

    const handleAddToCart = () => {
        if (!cap || !cap.id) return;
        dispatch(addToCart({
            key: `pre:${cap.id}`,
            kind: "preDesigned",
            preDesignedCapId: cap.id,
            name: cap.name ?? "",
            imagePath: getPreDesignedCapImageUrl(cap.id),
            unitPrice: cap.price ?? 0,
            quantity: 1
        }));
        toast(formatMessage({ id: "notifications.messages.addedToCart" }));
    };

    return <Fragment>
        <Seo title="MobyLab Web App | Pre-designed cap" />
        <WebsiteLayout>
            <Box sx={{ padding: "20px 50px", maxWidth: 1100, mx: "auto" }}>
                <Button startIcon={<ArrowBackIcon />} onClick={() => navigate(AppRoute.PreDesigned)} sx={{ mb: 2 }}>
                    <FormattedMessage id="globals.back" />
                </Button>
                <DataLoadingContainer isError={isError} isLoading={isLoading} tryReload={tryReload}>
                    {cap && (
                        <Stack direction={{ xs: "column", md: "row" }} spacing={4}>
                            <Card sx={{ flex: 1, maxWidth: 500 }}>
                                {cap.id && (
                                    <CardMedia
                                        component="img"
                                        image={getPreDesignedCapImageUrl(cap.id)}
                                        alt={cap.name ?? ""}
                                        sx={{ width: "100%", height: 400, objectFit: "cover", bgcolor: "grey.100" }}
                                        onError={(e) => { (e.currentTarget as HTMLImageElement).style.visibility = "hidden"; }}
                                    />
                                )}
                            </Card>
                            <Box sx={{ flex: 1 }}>
                                <Typography variant="h3" sx={{ mb: 1 }}>{cap.name}</Typography>
                                <Chip label={<FormattedMessage id="globals.preDesigned" />} size="small" sx={{ mb: 2 }} />
                                <Typography variant="body1" sx={{ mb: 3 }}>{cap.description}</Typography>
                                <Typography variant="h4" sx={{ fontWeight: 700, mb: 3 }}>
                                    {Number(cap.price ?? 0).toFixed(2)} RON
                                </Typography>
                                <Button
                                    variant="contained"
                                    size="large"
                                    startIcon={<AddShoppingCartIcon />}
                                    onClick={handleAddToCart}
                                >
                                    <FormattedMessage id="globals.addToCart" />
                                </Button>
                            </Box>
                        </Stack>
                    )}
                </DataLoadingContainer>
            </Box>
        </WebsiteLayout>
    </Fragment>;
});
