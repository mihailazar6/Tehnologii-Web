import { WebsiteLayout } from "presentation/layouts/WebsiteLayout";
import { Fragment, memo, useState } from "react";
import {
    Box,
    Card,
    CardContent,
    MenuItem,
    Select,
    Stack,
    TablePagination,
    TextField,
    Typography
} from "@mui/material";
import { Seo } from "@presentation/components/ui/Seo";
import { FormattedMessage, useIntl } from "react-intl";
import { useGetAllOrders, useUpdateOrderStatus, getPreDesignedCapImageUrl, getCustomCapImageUrl } from "@infrastructure/apis/api-management";
import { DataLoadingContainer } from "@presentation/components/ui/LoadingDisplay";
import { useQueryClient } from "@tanstack/react-query";
import { OrderStatusEnum } from "@infrastructure/apis/client";
import { toast } from "react-toastify";

export const AdminOrdersPage = memo(() => {
    const { formatMessage } = useIntl();
    const queryClient = useQueryClient();
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(8);
    const [search, setSearch] = useState("");
    const { data, isError, isLoading, queryKey } = useGetAllOrders(page, pageSize, search);
    const paged = data?.response;
    const tryReload = () => queryClient.invalidateQueries({ queryKey: [queryKey], type: "all" });
    const { mutateAsync: updateStatus } = useUpdateOrderStatus();

    const onStatusChange = async (id: string, status: OrderStatusEnum) => {
        try {
            await updateStatus({ id, status });
            toast(formatMessage({ id: "notifications.messages.orderStatusUpdated" }));
        } catch {
            toast.error(formatMessage({ id: "notifications.errors.cannotUpdate" }));
        }
    };

    return <Fragment>
        <Seo title="MobyLab Web App | Admin orders" />
        <WebsiteLayout>
            <Box sx={{ padding: "20px 50px", maxWidth: 1200, mx: "auto" }}>
                <Typography variant="h4" sx={{ mb: 3 }}>
                    <FormattedMessage id="globals.adminOrders" />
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
                            {paged.data.map((order) => (
                                <Card key={order.id}>
                                    <CardContent>
                                        <Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between" spacing={2}>
                                            <Box sx={{ flex: 1 }}>
                                                <Typography variant="subtitle2" color="text.secondary">
                                                    #{order.id?.slice(0, 8)} — {new Date(order.createdAt).toLocaleString()}
                                                </Typography>
                                                <Typography variant="body2">
                                                    {order.user?.name} ({order.user?.email})
                                                </Typography>
                                                <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                                                    {order.deliveryAddress?.fullName}, {order.deliveryAddress?.street}, {order.deliveryAddress?.city}, {order.deliveryAddress?.country}
                                                </Typography>
                                                <Stack spacing={1.5} sx={{ mt: 1.5 }}>
                                                    {order.items?.map((it) => {
                                                        const isCustom = !!it.customCap;
                                                        const name = it.preDesignedCap?.name ?? it.customCap?.name ?? "";
                                                        const imageUrl = isCustom && it.customCap?.id
                                                            ? getCustomCapImageUrl(it.customCap.id)
                                                            : it.preDesignedCap?.id ? getPreDesignedCapImageUrl(it.preDesignedCap.id) : undefined;
                                                        return (
                                                            <Stack direction="row" spacing={2} key={it.id} alignItems="flex-start">
                                                                {imageUrl && (
                                                                    <img
                                                                        src={imageUrl}
                                                                        alt={name}
                                                                        style={{ width: 72, height: 72, objectFit: "cover", borderRadius: 4, flexShrink: 0 }}
                                                                        onError={(e) => { (e.currentTarget as HTMLImageElement).style.visibility = "hidden"; }}
                                                                    />
                                                                )}
                                                                <Box sx={{ flex: 1, minWidth: 0 }}>
                                                                    <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.25 }}>
                                                                        <Typography variant="body2" color="text.secondary">
                                                                            <FormattedMessage id={isCustom ? "globals.customize" : "globals.preDesigned"} />
                                                                        </Typography>
                                                                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                                                            {it.quantity} x {name} ({Number(it.unitPrice).toFixed(2)} RON)
                                                                        </Typography>
                                                                    </Stack>
                                                                    {isCustom && it.customCap?.capTemplate?.name && (
                                                                        <Typography variant="caption" color="text.secondary" display="block">
                                                                            <FormattedMessage id="globals.templates" />: {it.customCap.capTemplate.name}
                                                                        </Typography>
                                                                    )}
                                                                    {isCustom && it.customCap?.notes && (
                                                                        <Typography variant="caption" color="text.secondary" display="block">
                                                                            <FormattedMessage id="globals.notes" />: {it.customCap.notes}
                                                                        </Typography>
                                                                    )}
                                                                    {!isCustom && it.preDesignedCap?.description && (
                                                                        <Typography variant="caption" color="text.secondary" display="block">
                                                                            {it.preDesignedCap.description}
                                                                        </Typography>
                                                                    )}
                                                                </Box>
                                                            </Stack>
                                                        );
                                                    })}
                                                </Stack>
                                            </Box>
                                            <Stack alignItems="flex-end" spacing={1} sx={{ minWidth: 200 }}>
                                                <Typography variant="body2" sx={{ fontWeight: 600 }}>{order.status}</Typography>
                                                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                                                    {Number(order.total).toFixed(2)} RON
                                                </Typography>
                                                <Select
                                                    size="small"
                                                    value={order.status}
                                                    onChange={(e) => onStatusChange(order.id!, e.target.value as OrderStatusEnum)}
                                                    fullWidth
                                                >
                                                    {Object.values(OrderStatusEnum).map(s => (
                                                        <MenuItem key={s} value={s}>{s}</MenuItem>
                                                    ))}
                                                </Select>
                                            </Stack>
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
