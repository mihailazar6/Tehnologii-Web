import { Button, Dialog, DialogContent, DialogTitle } from "@mui/material";
import { useDialogController } from "../Dialog.controller";
import { CapTemplateAddForm } from "@presentation/components/forms/CapTemplate/CapTemplateAddForm";
import { useIntl } from "react-intl";

export const CapTemplateAddDialog = () => {
    const { open, close, isOpen } = useDialogController();
    const { formatMessage } = useIntl();

    return <div>
        <Button variant="outlined" onClick={open}>
            {formatMessage({ id: "labels.addCapTemplate" })}
        </Button>
        <Dialog open={isOpen} onClose={close} fullWidth maxWidth="md">
            <DialogTitle>{formatMessage({ id: "labels.addCapTemplate" })}</DialogTitle>
            <DialogContent>
                <CapTemplateAddForm onSubmit={close} />
            </DialogContent>
        </Dialog>
    </div>;
};
