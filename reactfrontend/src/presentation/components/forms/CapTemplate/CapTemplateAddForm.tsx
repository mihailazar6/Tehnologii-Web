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
import { ChangeEvent } from "react";
import { useCapTemplateAddFormController } from "./CapTemplateAddForm.controller";

export const CapTemplateAddForm = (props: { onSubmit?: () => void }) => {
    const { formatMessage } = useIntl();
    const { state, actions, computed } = useCapTemplateAddFormController(props.onSubmit);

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
                <div className="col-span-1">
                    <FormControl fullWidth error={!isUndefined(state.errors.name)}>
                        <FormLabel required><FormattedMessage id="globals.name" /></FormLabel>
                        <OutlinedInput {...actions.register("name")} placeholder={placeholder("globals.name")} autoComplete="off" />
                        <FormHelperText hidden={isUndefined(state.errors.name)}>{state.errors.name?.message}</FormHelperText>
                    </FormControl>
                </div>
                <div className="col-span-1">
                    <FormControl fullWidth error={!isUndefined(state.errors.basePrice)}>
                        <FormLabel required><FormattedMessage id="globals.basePrice" /></FormLabel>
                        <OutlinedInput type="number" inputProps={{ step: "0.01", min: 0 }} {...actions.register("basePrice")} placeholder={placeholder("globals.basePrice")} autoComplete="off" />
                        <FormHelperText hidden={isUndefined(state.errors.basePrice)}>{state.errors.basePrice?.message}</FormHelperText>
                    </FormControl>
                </div>
                <div className="col-span-2">
                    <FormControl fullWidth error={!isUndefined(state.errors.file)}>
                        <FormLabel required><FormattedMessage id="globals.designFile" /></FormLabel>
                        <input type="file" accept="image/jpeg,image/png" onChange={onFileChange} style={{ marginTop: 8 }} />
                        {file && <Typography variant="caption" sx={{ mt: 1 }}>{file.name}</Typography>}
                        <FormHelperText hidden={isUndefined(state.errors.file)}>{(state.errors.file as any)?.message}</FormHelperText>
                    </FormControl>
                </div>
                <div className="col-span-2">
                    <FormControl fullWidth error={!isUndefined(state.errors.description)}>
                        <FormLabel required><FormattedMessage id="globals.description" /></FormLabel>
                        <OutlinedInput {...actions.register("description")} placeholder={placeholder("globals.description")} multiline minRows={3} autoComplete="off" />
                        <FormHelperText hidden={isUndefined(state.errors.description)}>{state.errors.description?.message}</FormHelperText>
                    </FormControl>
                </div>
                <Button className="-col-end-1 col-span-1" type="submit" disabled={!isEmpty(state.errors) || computed.isSubmitting}>
                    {!computed.isSubmitting && <FormattedMessage id="globals.submit" />}
                    {computed.isSubmitting && <CircularProgress />}
                </Button>
            </div>
        </Stack>
    </form>;
};
