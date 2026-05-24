import { WebsiteLayout } from "presentation/layouts/WebsiteLayout";
import { Fragment, memo } from "react";
import { Box, Button, Card, CardMedia, Chip, Stack, Typography } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { Seo } from "@presentation/components/ui/Seo";
import { FormattedMessage } from "react-intl";
import { useGetCapTemplate, getCapTemplateImageUrl } from "@infrastructure/apis/api-management";
import { DataLoadingContainer } from "@presentation/components/ui/LoadingDisplay";
import { useNavigate, useParams } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { AppRoute } from "routes";
import { CustomCapAddDialog } from "@presentation/components/ui/Dialogs/CustomCapDialogs/CustomCapAddDialog";
import { useAppSelector } from "@application/store";

export const TemplateDetailsPage = memo(() => {
    const { templateId } = useParams<{ templateId: string }>();
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const { loggedIn } = useAppSelector(x => x.profileReducer);
    const { data, isError, isLoading, queryKey } = useGetCapTemplate(templateId);
    const tpl = data?.response;
    const tryReload = () => queryClient.invalidateQueries({ queryKey: [queryKey], type: "all" });

    return <Fragment>
        <Seo title="MobyLab Web App | Cap template" />
        <WebsiteLayout>
            <Box sx={{ padding: "20px 50px", maxWidth: 1100, mx: "auto" }}>
                <Button startIcon={<ArrowBackIcon />} onClick={() => navigate(AppRoute.Templates)} sx={{ mb: 2 }}>
                    <FormattedMessage id="globals.back" />
                </Button>
                <DataLoadingContainer isError={isError} isLoading={isLoading} tryReload={tryReload}>
                    {tpl && (
                        <Stack direction={{ xs: "column", md: "row" }} spacing={4}>
                            <Card sx={{ flex: 1, maxWidth: 500 }}>
                                {tpl.id && (
                                    <CardMedia
                                        component="img"
                                        image={getCapTemplateImageUrl(tpl.id)}
                                        alt={tpl.name ?? ""}
                                        sx={{ width: "100%", height: 400, objectFit: "cover", bgcolor: "grey.100" }}
                                        onError={(e) => { (e.currentTarget as HTMLImageElement).style.visibility = "hidden"; }}
                                    />
                                )}
                            </Card>
                            <Box sx={{ flex: 1 }}>
                                <Typography variant="h3" sx={{ mb: 1 }}>{tpl.name}</Typography>
                                <Chip label={<FormattedMessage id="globals.templates" />} size="small" sx={{ mb: 2 }} />
                                <Typography variant="body1" sx={{ mb: 3 }}>{tpl.description}</Typography>
                                <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                                    {Number(tpl.basePrice ?? 0).toFixed(2)} RON
                                </Typography>
                                <Typography variant="caption" color="text.secondary" sx={{ display: "block", mb: 3 }}>
                                    <FormattedMessage id="globals.basePrice" />
                                </Typography>
                                {loggedIn ? (
                                    <CustomCapAddDialog template={tpl} />
                                ) : (
                                    <Button variant="contained" onClick={() => navigate(AppRoute.Login)}>
                                        <FormattedMessage id="globals.loginToCustomize" />
                                    </Button>
                                )}
                            </Box>
                        </Stack>
                    )}
                </DataLoadingContainer>
            </Box>
        </WebsiteLayout>
    </Fragment>;
});
