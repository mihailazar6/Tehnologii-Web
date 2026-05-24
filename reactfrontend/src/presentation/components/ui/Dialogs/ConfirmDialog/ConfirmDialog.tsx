import { Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from "@mui/material";
import { FormattedMessage } from "react-intl";
import { ReactNode } from "react";

type ConfirmDialogProps = {
    open: boolean;
    title: ReactNode;
    message: ReactNode;
    onCancel: () => void;
    onConfirm: () => void;
    confirmLabelId?: string;
    cancelLabelId?: string;
    isLoading?: boolean;
};

export const ConfirmDialog = (props: ConfirmDialogProps) => {
    const confirmId = props.confirmLabelId ?? "labels.yes";
    const cancelId = props.cancelLabelId ?? "labels.no";

    return <Dialog open={props.open} onClose={props.onCancel}>
        <DialogTitle>{props.title}</DialogTitle>
        <DialogContent>
            <DialogContentText>{props.message}</DialogContentText>
        </DialogContent>
        <DialogActions>
            <Button onClick={props.onCancel} disabled={props.isLoading}>
                <FormattedMessage id={cancelId} />
            </Button>
            <Button onClick={props.onConfirm} color="error" variant="contained" disabled={props.isLoading} autoFocus>
                <FormattedMessage id={confirmId} />
            </Button>
        </DialogActions>
    </Dialog>;
};
