import { WebsiteLayout } from "presentation/layouts/WebsiteLayout";
import { Fragment, memo, useEffect, useState } from "react";
import {
    Box,
    Card,
    CardActionArea,
    CardContent,
    CardMedia,
    Stack,
    TablePagination,
    TextField,
    Typography
} from "@mui/material";
import { Seo } from "@presentation/components/ui/Seo";
import { FormattedMessage, useIntl } from "react-intl";
import { useGetCapTemplates, getCapTemplateImageUrl } from "@infrastructure/apis/api-management";
import { DataLoadingContainer } from "@presentation/components/ui/LoadingDisplay";
import { useQueryClient } from "@tanstack/react-query";
import { useNavigate, generatePath } from "react-router-dom";
import { AppRoute } from "routes";

export const TemplatesPage = memo(() => {
    const { formatMessage } = useIntl();
    const queryClient = useQueryClient();
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(8);
    const [searchInput, setSearchInput] = useState("");
    const [search, setSearch] = useState("");

    useEffect(() => {
        const h = setTimeout(() => {
            setSearch(searchInput.trim());
            setPage(1);
        }, 300);
        return () => clearTimeout(h);
    }, [searchInput]);

    const { data, isError, isLoading, queryKey } = useGetCapTemplates(page, pageSize, search);
    const paged = data?.response;
    const tryReload = () => queryClient.invalidateQueries({ queryKey: [queryKey], type: "all" });
    const navigate = useNavigate();

    return <Fragment>
        <Seo title="MobyLab Web App | Cap templates" />
        <WebsiteLayout>
            <Box sx={{ padding: "20px 50px" }}>
                <Typography variant="h4" sx={{ mb: 2 }}>
                    <FormattedMessage id="globals.templates" />
                </Typography>

                <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ mb: 2 }}>
                    <TextField
                        size="small"
                        value={searchInput}
                        onChange={(e) => setSearchInput(e.target.value)}
                        placeholder={formatMessage({ id: "globals.placeholders.search" })}
                        sx={{ minWidth: 260 }}
                    />
                </Stack>

                <DataLoadingContainer isError={isError} isLoading={isLoading} tryReload={tryReload}>
                    {paged && paged.data && paged.data.length > 0 ? (
                        <Box sx={{
                            display: "grid",
                            gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "1fr 1fr 1fr", lg: "1fr 1fr 1fr 1fr" },
                            gap: 2
                        }}>
                            {paged.data.map((item) => (
                                <Card key={item.id} sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
                                    <CardActionArea
                                        onClick={() => navigate(generatePath(AppRoute.TemplateDetails, { templateId: item.id ?? "" }))}
                                        sx={{ height: "100%", display: "flex", flexDirection: "column", alignItems: "stretch" }}
                                    >
                                        {item.id && (
                                            <CardMedia
                                                component="img"
                                                image={getCapTemplateImageUrl(item.id)}
                                                alt={item.name ?? ""}
                                                sx={{ height: 180, objectFit: "cover", bgcolor: "grey.100" }}
                                                onError={(e) => { (e.currentTarget as HTMLImageElement).style.visibility = "hidden"; }}
                                            />
                                        )}
                                        <CardContent sx={{ flexGrow: 1, width: "100%" }}>
                                            <Typography variant="h6">{item.name}</Typography>
                                            <Typography variant="body2" color="text.secondary" sx={{ mt: 1, mb: 2 }}>
                                                {item.description}
                                            </Typography>
                                            <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                                                <FormattedMessage id="globals.basePrice" />: {Number(item.basePrice ?? 0).toFixed(2)} RON
                                            </Typography>
                                        </CardContent>
                                    </CardActionArea>
                                </Card>
                            ))}
                        </Box>
                    ) : (
                        <Typography sx={{ py: 4, color: "text.secondary" }}>
                            <FormattedMessage id="globals.noResults" />
                        </Typography>
                    )}

                    {paged && paged.totalCount !== undefined && paged.totalCount > 0 && (
                        <TablePagination
                            component="div"
                            count={paged.totalCount ?? 0}
                            page={(paged.totalCount ?? 0) !== 0 ? (paged.page ?? 1) - 1 : 0}
                            onPageChange={(_, p) => setPage(p + 1)}
                            rowsPerPage={paged.pageSize ?? pageSize}
                            onRowsPerPageChange={(e) => { setPageSize(parseInt(e.target.value, 10)); setPage(1); }}
                            labelRowsPerPage={formatMessage({ id: "labels.itemsPerPage" })}
                            rowsPerPageOptions={[4, 8, 12, 24]}
                        />
                    )}
                </DataLoadingContainer>
            </Box>
        </WebsiteLayout>
    </Fragment>;
});
