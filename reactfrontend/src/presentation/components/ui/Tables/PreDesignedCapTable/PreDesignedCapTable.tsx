import { useIntl } from "react-intl";
import { isUndefined } from "lodash";
import { IconButton, Stack, TablePagination, TextField, Tooltip } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import { useState } from "react";
import { DataLoadingContainer } from "../../LoadingDisplay";
import { DataTable } from "@presentation/components/ui/Tables/DataTable";
import { PreDesignedCapRecord } from "@infrastructure/apis/client";
import { PreDesignedCapAddDialog } from "../../Dialogs/PreDesignedCapDialogs/PreDesignedCapAddDialog";
import { PreDesignedCapUpdateDialog } from "../../Dialogs/PreDesignedCapDialogs/PreDesignedCapUpdateDialog";
import { ConfirmDialog } from "../../Dialogs/ConfirmDialog/ConfirmDialog";
import { usePreDesignedCapTableController } from "./PreDesignedCapTable.controller";

const useHeader = (): { key: keyof PreDesignedCapRecord, name: string, order: number, render?: (value: any, entry?: PreDesignedCapRecord) => JSX.Element }[] => {
    const { formatMessage } = useIntl();

    return [
        { key: "name", name: formatMessage({ id: "globals.name" }), order: 1 },
        {
            key: "description",
            name: formatMessage({ id: "globals.description" }),
            order: 2,
            render: (value: string) => <span title={value}>{value && value.length > 60 ? value.slice(0, 60) + "…" : value}</span>
        },
        {
            key: "price",
            name: formatMessage({ id: "globals.price" }),
            order: 3,
            render: (value: number) => <span>{Number(value).toFixed(2)}</span>
        },
        {
            key: "imagePath",
            name: formatMessage({ id: "globals.imagePath" }),
            order: 4,
            render: (value: string) => <span className="text-xs break-all">{value}</span>
        }
    ];
};

export const PreDesignedCapTable = () => {
    const { formatMessage } = useIntl();
    const header = useHeader();
    const {
        handleChangePage,
        handleChangePageSize,
        pagedData,
        isError,
        isLoading,
        tryReload,
        labelDisplay,
        remove,
        searchInput,
        onSearchChange
    } = usePreDesignedCapTableController();

    const [pendingDelete, setPendingDelete] = useState<PreDesignedCapRecord | null>(null);
    const [isDeleting, setIsDeleting] = useState(false);

    const confirmDelete = async () => {
        if (!pendingDelete?.id) return;
        try {
            setIsDeleting(true);
            await remove(pendingDelete.id);
            setPendingDelete(null);
        } finally {
            setIsDeleting(false);
        }
    };

    return <DataLoadingContainer isError={isError} isLoading={isLoading} tryReload={tryReload}>
        <Stack direction={{ xs: "column", sm: "row" }} spacing={2} alignItems={{ sm: "center" }} sx={{ mb: 2 }}>
            <PreDesignedCapAddDialog />
            <TextField
                size="small"
                value={searchInput}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={formatMessage({ id: "globals.placeholders.search" })}
                sx={{ minWidth: 260 }}
            />
        </Stack>

        {!isUndefined(pagedData) && !isUndefined(pagedData?.totalCount) && !isUndefined(pagedData?.page) && !isUndefined(pagedData?.pageSize) &&
            <TablePagination
                component="div"
                count={pagedData.totalCount}
                page={pagedData.totalCount !== 0 ? pagedData.page - 1 : 0}
                onPageChange={handleChangePage}
                rowsPerPage={pagedData.pageSize}
                onRowsPerPageChange={handleChangePageSize}
                labelRowsPerPage={formatMessage({ id: "labels.itemsPerPage" })}
                labelDisplayedRows={labelDisplay}
                showFirstButton
                showLastButton
            />}

        <DataTable
            data={pagedData?.data ?? []}
            header={header}
            extraHeader={[{
                key: "actions",
                name: formatMessage({ id: "labels.actions" }),
                order: 5,
                render: (entry) => <>
                    <PreDesignedCapUpdateDialog entity={entry} />
                    <Tooltip title={formatMessage({ id: "labels.delete" })}>
                        <IconButton color="error" onClick={() => setPendingDelete(entry)}>
                            <DeleteIcon fontSize="small" />
                        </IconButton>
                    </Tooltip>
                </>
            }]}
        />

        <ConfirmDialog
            open={pendingDelete !== null}
            title={formatMessage({ id: "labels.confirmDeleteTitle" })}
            message={formatMessage({ id: "labels.confirmDeletePreDesignedCap" }, { name: pendingDelete?.name ?? "" })}
            onCancel={() => setPendingDelete(null)}
            onConfirm={confirmDelete}
            isLoading={isDeleting}
        />
    </DataLoadingContainer>;
};
