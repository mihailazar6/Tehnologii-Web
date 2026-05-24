import { useIntl } from "react-intl";
import { isUndefined } from "lodash";
import { IconButton, Stack, TablePagination, TextField, Tooltip } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import { useState } from "react";
import { DataLoadingContainer } from "../../LoadingDisplay";
import { DataTable } from "@presentation/components/ui/Tables/DataTable";
import { CapTemplateRecord } from "@infrastructure/apis/client";
import { CapTemplateAddDialog } from "../../Dialogs/CapTemplateDialogs/CapTemplateAddDialog";
import { CapTemplateUpdateDialog } from "../../Dialogs/CapTemplateDialogs/CapTemplateUpdateDialog";
import { ConfirmDialog } from "../../Dialogs/ConfirmDialog/ConfirmDialog";
import { useCapTemplateTableController } from "./CapTemplateTable.controller";

const useHeader = (): { key: keyof CapTemplateRecord, name: string, order: number, render?: (value: any, entry?: CapTemplateRecord) => JSX.Element }[] => {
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
            key: "basePrice",
            name: formatMessage({ id: "globals.basePrice" }),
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

export const CapTemplateTable = () => {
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
    } = useCapTemplateTableController();

    const [pendingDelete, setPendingDelete] = useState<CapTemplateRecord | null>(null);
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
            <CapTemplateAddDialog />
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
                    <CapTemplateUpdateDialog entity={entry} />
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
            message={formatMessage({ id: "labels.confirmDeleteCapTemplate" }, { name: pendingDelete?.name ?? "" })}
            onCancel={() => setPendingDelete(null)}
            onConfirm={confirmDelete}
            isLoading={isDeleting}
        />
    </DataLoadingContainer>;
};
