import { Button, Dialog, DialogContent, DialogTitle } from "@mui/material";
import { useDialogController } from "../Dialog.controller";
import { CustomCapAddForm } from "@presentation/components/forms/CustomCap/CustomCapAddForm";
import { useIntl } from "react-intl";
import { CapTemplateRecord } from "@infrastructure/apis/client";

export const CustomCapAddDialog = (props: { template: CapTemplateRecord }) => {
    const { open, close, isOpen } = useDialogController();
    const { formatMessage } = useIntl();

    return <div>
        <Button variant="contained" onClick={open}>
            {formatMessage({ id: "globals.customize" })}
        </Button>
        <Dialog open={isOpen} onClose={close} fullWidth maxWidth="md">
            <DialogTitle>{formatMessage({ id: "globals.customize" })}</DialogTitle>
            <DialogContent>
                <CustomCapAddForm template={props.template} onSubmit={close} />
            </DialogContent>
        </Dialog>
    </div>;
};
