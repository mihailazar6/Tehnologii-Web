import {
    Button,
    Checkbox,
    CircularProgress,
    FormControl,
    FormControlLabel,
    FormHelperText,
    FormLabel,
    MenuItem,
    OutlinedInput,
    Radio,
    RadioGroup,
    Select,
    Stack
} from "@mui/material";
import { FormattedMessage, useIntl } from "react-intl";
import { isEmpty, isUndefined } from "lodash";
import { useFeedbackFormController } from "./FeedbackForm.controller";
import { FeedbackCategoryEnum } from "@infrastructure/apis/client";

export const FeedbackForm = (props: { onSubmit?: () => void }) => {
    const { formatMessage } = useIntl();
    const { state, actions, computed } = useFeedbackFormController(props.onSubmit);

    const category = actions.watch("category");
    const rating = actions.watch("rating");
    const isAnonymous = actions.watch("isAnonymous");

    return <form onSubmit={actions.handleSubmit(actions.submit)}>
        <Stack spacing={4} style={{ width: "100%" }}>
            <FormControl fullWidth error={!isUndefined(state.errors.category)}>
                <FormLabel required>
                    <FormattedMessage id="globals.feedbackCategory" />
                </FormLabel>
                <Select
                    {...actions.register("category")}
                    value={category ?? ""}
                    onChange={actions.selectCategory}
                    displayEmpty
                >
                    <MenuItem value="" disabled>
                        <span className="text-gray">
                            {formatMessage(
                                { id: "globals.placeholders.selectInput" },
                                { fieldName: formatMessage({ id: "globals.feedbackCategory" }) }
                            )}
                        </span>
                    </MenuItem>
                    <MenuItem value={FeedbackCategoryEnum.ProductQuality}>
                        <FormattedMessage id="globals.feedback.productQuality" />
                    </MenuItem>
                    <MenuItem value={FeedbackCategoryEnum.Delivery}>
                        <FormattedMessage id="globals.feedback.delivery" />
                    </MenuItem>
                    <MenuItem value={FeedbackCategoryEnum.Website}>
                        <FormattedMessage id="globals.feedback.website" />
                    </MenuItem>
                    <MenuItem value={FeedbackCategoryEnum.Other}>
                        <FormattedMessage id="globals.feedback.other" />
                    </MenuItem>
                </Select>
                <FormHelperText hidden={isUndefined(state.errors.category)}>
                    {state.errors.category?.message}
                </FormHelperText>
            </FormControl>

            <FormControl error={!isUndefined(state.errors.rating)}>
                <FormLabel required>
                    <FormattedMessage id="globals.rating" />
                </FormLabel>
                <RadioGroup
                    row
                    value={String(rating ?? "")}
                    onChange={(e) => actions.setValue("rating", Number(e.target.value), { shouldValidate: true })}
                >
                    {[1, 2, 3, 4, 5].map((n) => (
                        <FormControlLabel
                            key={n}
                            value={String(n)}
                            control={<Radio />}
                            label={String(n)}
                        />
                    ))}
                </RadioGroup>
                <FormHelperText hidden={isUndefined(state.errors.rating)}>
                    {state.errors.rating?.message}
                </FormHelperText>
            </FormControl>

            <FormControl>
                <FormControlLabel
                    control={
                        <Checkbox
                            checked={!!isAnonymous}
                            onChange={(e) => actions.setValue("isAnonymous", e.target.checked, { shouldValidate: true })}
                        />
                    }
                    label={formatMessage({ id: "globals.submitAnonymously" })}
                />
            </FormControl>

            <FormControl fullWidth error={!isUndefined(state.errors.comments)}>
                <FormLabel required>
                    <FormattedMessage id="globals.comments" />
                </FormLabel>
                <OutlinedInput
                    {...actions.register("comments")}
                    placeholder={formatMessage(
                        { id: "globals.placeholders.textInput" },
                        { fieldName: formatMessage({ id: "globals.comments" }) }
                    )}
                    multiline
                    minRows={5}
                    autoComplete="off"
                />
                <FormHelperText hidden={isUndefined(state.errors.comments)}>
                    {state.errors.comments?.message}
                </FormHelperText>
            </FormControl>

            <Button type="submit" variant="contained" disabled={!isEmpty(state.errors) || computed.isSubmitting}>
                {!computed.isSubmitting && <FormattedMessage id="globals.submit" />}
                {computed.isSubmitting && <CircularProgress size={20} />}
            </Button>
        </Stack>
    </form>;
};
