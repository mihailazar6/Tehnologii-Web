import { Button, Dialog, DialogContent, DialogTitle } from "@mui/material";
import { usePreDesignedCapAddDialogController } from "./PreDesignedCapAddDialog.controller";
import { PreDesignedCapAddForm } from "@presentation/components/forms/PreDesignedCap/PreDesignedCapAddForm";
import { useIntl } from "react-intl";

export const PreDesignedCapAddDialog = () => {
    const { open, close, isOpen } = usePreDesignedCapAddDialogController();
    const { formatMessage } = useIntl();

    return <div>
        <Button variant="outlined" onClick={open}>
            {formatMessage({ id: "labels.addPreDesignedCap" })}
        </Button>
        <Dialog open={isOpen} onClose={close} fullWidth maxWidth="md">
            <DialogTitle>{formatMessage({ id: "labels.addPreDesignedCap" })}</DialogTitle>
            <DialogContent>
                <PreDesignedCapAddForm onSubmit={close} />
            </DialogContent>
        </Dialog>
    </div>;
};
