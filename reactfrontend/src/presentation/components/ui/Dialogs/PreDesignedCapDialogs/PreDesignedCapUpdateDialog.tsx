import { IconButton, Dialog, DialogContent, DialogTitle, Tooltip } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import { useDialogController } from "../Dialog.controller";
import { PreDesignedCapUpdateForm } from "@presentation/components/forms/PreDesignedCap/PreDesignedCapUpdateForm";
import { useIntl } from "react-intl";
import { PreDesignedCapRecord } from "@infrastructure/apis/client";

export const PreDesignedCapUpdateDialog = (props: { entity: PreDesignedCapRecord }) => {
    const { open, close, isOpen } = useDialogController();
    const { formatMessage } = useIntl();

    return <>
        <Tooltip title={formatMessage({ id: "labels.edit" })}>
            <IconButton onClick={open} color="primary">
                <EditIcon />
            </IconButton>
        </Tooltip>
        <Dialog open={isOpen} onClose={close} fullWidth maxWidth="md">
            <DialogTitle>{formatMessage({ id: "labels.editPreDesignedCap" })}</DialogTitle>
            <DialogContent>
                <PreDesignedCapUpdateForm initial={props.entity} onSubmit={close} />
            </DialogContent>
        </Dialog>
    </>;
};
