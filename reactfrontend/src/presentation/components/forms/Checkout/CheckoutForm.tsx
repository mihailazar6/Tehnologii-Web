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
import { useCheckoutFormController } from "./CheckoutForm.controller";
import { CheckoutFormModel } from "./CheckoutForm.types";

type FieldKey = keyof CheckoutFormModel;

const fields: { name: FieldKey; labelId: string; colSpan: 1 | 2 }[] = [
    { name: "fullName", labelId: "globals.fullName", colSpan: 2 },
    { name: "phone", labelId: "globals.phone", colSpan: 1 },
    { name: "country", labelId: "globals.country", colSpan: 1 },
    { name: "city", labelId: "globals.city", colSpan: 1 },
    { name: "zipCode", labelId: "globals.zipCode", colSpan: 1 },
    { name: "street", labelId: "globals.street", colSpan: 2 }
];

export const CheckoutForm = (props: { onComplete?: () => void }) => {
    const { formatMessage } = useIntl();
    const { state, actions, computed } = useCheckoutFormController(props.onComplete);

    return <form onSubmit={actions.handleSubmit(actions.submit)}>
        <Stack spacing={3}>
            <div className="grid grid-cols-2 gap-x-5 gap-y-3">
                {fields.map(({ name, labelId, colSpan }) => (
                    <FormControl
                        key={name}
                        fullWidth
                        error={!isUndefined(state.errors[name])}
                        className={colSpan === 2 ? "col-span-2" : undefined}
                    >
                        <FormLabel required><FormattedMessage id={labelId} /></FormLabel>
                        <OutlinedInput
                            {...actions.register(name)}
                            placeholder={formatMessage(
                                { id: "globals.placeholders.textInput" },
                                { fieldName: formatMessage({ id: labelId }) }
                            )}
                        />
                        <FormHelperText hidden={isUndefined(state.errors[name])}>
                            {state.errors[name]?.message}
                        </FormHelperText>
                    </FormControl>
                ))}
            </div>

            <Stack direction="row" justifyContent="space-between" alignItems="center">
                <Typography variant="h5" sx={{ fontWeight: 700 }}>
                    <FormattedMessage id="globals.total" />: {computed.total.toFixed(2)} RON
                </Typography>
                <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    disabled={!isEmpty(state.errors) || computed.isSubmitting}
                >
                    {computed.isSubmitting
                        ? <CircularProgress size={24} />
                        : <FormattedMessage id="globals.placeOrder" />}
                </Button>
            </Stack>
        </Stack>
    </form>;
};
