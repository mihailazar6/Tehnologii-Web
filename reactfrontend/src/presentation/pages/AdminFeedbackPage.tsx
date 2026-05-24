import { WebsiteLayout } from "presentation/layouts/WebsiteLayout";
import { Fragment, memo, useState } from "react";
import {
    Box,
    Card,
    CardContent,
    Chip,
    Rating,
    Stack,
    TablePagination,
    TextField,
    Typography
} from "@mui/material";
import { Seo } from "@presentation/components/ui/Seo";
import { FormattedMessage, useIntl } from "react-intl";
import { useGetAllFeedback } from "@infrastructure/apis/api-management";
import { DataLoadingContainer } from "@presentation/components/ui/LoadingDisplay";
import { useQueryClient } from "@tanstack/react-query";

export const AdminFeedbackPage = memo(() => {
    const { formatMessage } = useIntl();
    const queryClient = useQueryClient();
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(8);
    const [search, setSearch] = useState("");
    const { data, isError, isLoading, queryKey } = useGetAllFeedback(page, pageSize, search);
    const paged = data?.response;
    const tryReload = () => queryClient.invalidateQueries({ queryKey: [queryKey], type: "all" });

    return <Fragment>
        <Seo title="MobyLab Web App | Admin feedback" />
        <WebsiteLayout>
            <Box sx={{ padding: "20px 50px", maxWidth: 1100, mx: "auto" }}>
                <Typography variant="h4" sx={{ mb: 3 }}>
                    <FormattedMessage id="globals.adminFeedback" />
                </Typography>

                <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ mb: 2 }}>
                    <TextField
                        size="small"
                        value={search}
                        onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                        placeholder={formatMessage({ id: "globals.placeholders.search" })}
                        sx={{ minWidth: 260 }}
                    />
                </Stack>

                <DataLoadingContainer isError={isError} isLoading={isLoading} tryReload={tryReload}>
                    {paged && paged.data && paged.data.length > 0 ? (
                        <Stack spacing={2}>
                            {paged.data.map((fb) => (
                                <Card key={fb.id}>
                                    <CardContent>
                                        <Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between" spacing={2}>
                                            <Box sx={{ flex: 1 }}>
                                                <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                                                    <Chip label={<FormattedMessage id={`globals.feedback.${fb.category.charAt(0).toLowerCase() + fb.category.slice(1)}`} />} size="small" />
                                                    <Rating value={fb.rating} readOnly size="small" />
                                                </Stack>
                                                <Typography variant="body2" color="text.secondary">
                                                    {fb.isAnonymous
                                                        ? formatMessage({ id: "globals.anonymous" })
                                                        : `${fb.user?.name ?? ""} (${fb.user?.email ?? ""})`}
                                                    {" — "}
                                                    {new Date(fb.createdAt).toLocaleString()}
                                                </Typography>
                                                <Typography variant="body1" sx={{ mt: 1, whiteSpace: "pre-wrap" }}>
                                                    {fb.comments}
                                                </Typography>
                                            </Box>
                                        </Stack>
                                    </CardContent>
                                </Card>
                            ))}
                        </Stack>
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
