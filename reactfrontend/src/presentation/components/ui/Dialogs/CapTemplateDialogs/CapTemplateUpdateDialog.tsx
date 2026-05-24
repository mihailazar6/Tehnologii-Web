import { IconButton, Dialog, DialogContent, DialogTitle, Tooltip } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import { useDialogController } from "../Dialog.controller";
import { CapTemplateUpdateForm } from "@presentation/components/forms/CapTemplate/CapTemplateUpdateForm";
import { useIntl } from "react-intl";
import { CapTemplateRecord } from "@infrastructure/apis/client";

export const CapTemplateUpdateDialog = (props: { entity: CapTemplateRecord }) => {
    const { open, close, isOpen } = useDialogController();
    const { formatMessage } = useIntl();

    return <>
        <Tooltip title={formatMessage({ id: "labels.edit" })}>
            <IconButton onClick={open} color="primary">
                <EditIcon />
            </IconButton>
        </Tooltip>
        <Dialog open={isOpen} onClose={close} fullWidth maxWidth="md">
            <DialogTitle>{formatMessage({ id: "labels.editCapTemplate" })}</DialogTitle>
            <DialogContent>
                <CapTemplateUpdateForm initial={props.entity} onSubmit={close} />
            </DialogContent>
        </Dialog>
    </>;
};
