import {
    Button,
    CircularProgress,
    FormControl,
    FormHelperText,
    FormLabel,
    OutlinedInput,
    Stack,
    Typography
} from "@mui/material";
import { FormattedMessage, useIntl } from "react-intl";
import { isEmpty, isUndefined } from "lodash";
import { useCustomCapAddFormController } from "./CustomCapAddForm.controller";
import { CapTemplateRecord } from "@infrastructure/apis/client";
import { ChangeEvent } from "react";

export const CustomCapAddForm = (props: { template: CapTemplateRecord; onSubmit?: () => void }) => {
    const { formatMessage } = useIntl();
    const { state, actions, computed } = useCustomCapAddFormController(props.template, props.onSubmit);

    const placeholder = (fieldId: string) =>
        formatMessage(
            { id: "globals.placeholders.textInput" },
            { fieldName: formatMessage({ id: fieldId }) }
        );

    const file = actions.watch("file");

    const onFileChange = (e: ChangeEvent<HTMLInputElement>) => {
        const f = e.target.files?.[0] ?? null;
        actions.setValue("file", f, { shouldValidate: true });
    };

    return <form onSubmit={actions.handleSubmit(actions.submit)}>
        <Stack spacing={4} style={{ width: "100%" }}>
            <div className="grid grid-cols-2 gap-y-5 gap-x-5">
                <div className="col-span-2">
                    <FormControl fullWidth error={!isUndefined(state.errors.name)}>
                        <FormLabel required><FormattedMessage id="globals.name" /></FormLabel>
                        <OutlinedInput {...actions.register("name")} placeholder={placeholder("globals.name")} autoComplete="off" />
                        <FormHelperText hidden={isUndefined(state.errors.name)}>{state.errors.name?.message}</FormHelperText>
                    </FormControl>
                </div>
                <div className="col-span-2">
                    <FormControl fullWidth error={!isUndefined(state.errors.notes)}>
                        <FormLabel><FormattedMessage id="globals.notes" /></FormLabel>
                        <OutlinedInput {...actions.register("notes")} placeholder={placeholder("globals.notes")} multiline minRows={3} autoComplete="off" />
                        <FormHelperText hidden={isUndefined(state.errors.notes)}>{state.errors.notes?.message}</FormHelperText>
                    </FormControl>
                </div>
                <div className="col-span-2">
                    <FormControl fullWidth error={!isUndefined(state.errors.file)}>
                        <FormLabel required><FormattedMessage id="globals.designFile" /></FormLabel>
                        <input
                            type="file"
                            accept="image/*"
                            onChange={onFileChange}
                            style={{ marginTop: 8 }}
                        />
                        {file && <Typography variant="caption" sx={{ mt: 1 }}>{file.name}</Typography>}
                        <FormHelperText hidden={isUndefined(state.errors.file)}>{(state.errors.file as any)?.message}</FormHelperText>
                    </FormControl>
                </div>
                <Button className="-col-end-1 col-span-1" type="submit" disabled={!isEmpty(state.errors) || computed.isSubmitting}>
                    {!computed.isSubmitting && <FormattedMessage id="globals.addToCart" />}
                    {computed.isSubmitting && <CircularProgress />}
                </Button>
            </div>
        </Stack>
    </form>;
};
