import { FeedbackFormController, FeedbackFormModel } from "./FeedbackForm.types";
import { yupResolver } from "@hookform/resolvers/yup";
import { useIntl } from "react-intl";
import * as yup from "yup";
import { useForm } from "react-hook-form";
import { useAddFeedback } from "@infrastructure/apis/api-management";
import { useCallback } from "react";
import { FeedbackCategoryEnum } from "@infrastructure/apis/client";
import { SelectChangeEvent } from "@mui/material";
import { toast } from "react-toastify";

const getDefaultValues = (): FeedbackFormModel => ({
    category: "",
    rating: 5,
    isAnonymous: false,
    comments: ""
});

const useInitFeedbackForm = () => {
    const { formatMessage } = useIntl();
    const defaultValues = getDefaultValues();

    const requiredMsg = (fieldId: string) =>
        formatMessage(
            { id: "globals.validations.requiredField" },
            { fieldName: formatMessage({ id: fieldId }) }
        );

    const schema = yup.object().shape({
        category: yup.string()
            .oneOf([
                FeedbackCategoryEnum.ProductQuality,
                FeedbackCategoryEnum.Delivery,
                FeedbackCategoryEnum.Website,
                FeedbackCategoryEnum.Other
            ])
            .required(requiredMsg("globals.feedbackCategory"))
            .default(defaultValues.category as any),
        rating: yup.number()
            .typeError(requiredMsg("globals.rating"))
            .min(1)
            .max(5)
            .required(requiredMsg("globals.rating"))
            .default(defaultValues.rating),
        isAnonymous: yup.boolean().required().default(defaultValues.isAnonymous),
        comments: yup.string()
            .required(requiredMsg("globals.comments"))
            .min(3)
            .default(defaultValues.comments)
    });

    return { defaultValues, resolver: yupResolver(schema) };
};

export const useFeedbackFormController = (onSubmit?: () => void): FeedbackFormController => {
    const { formatMessage } = useIntl();
    const { defaultValues, resolver } = useInitFeedbackForm();
    const { mutateAsync: add, status } = useAddFeedback();

    const submit = useCallback(async (data: FeedbackFormModel) => {
        await add({
            category: data.category as FeedbackCategoryEnum,
            rating: data.rating,
            isAnonymous: data.isAnonymous,
            comments: data.comments
        });
        toast(formatMessage({ id: "notifications.messages.feedbackSuccess" }));
        if (onSubmit) onSubmit();
    }, [add, onSubmit, formatMessage]);

    const {
        register,
        handleSubmit,
        watch,
        setValue,
        formState: { errors }
    } = useForm<FeedbackFormModel>({ defaultValues, resolver });

    const selectCategory = useCallback((event: SelectChangeEvent<FeedbackCategoryEnum | "">) => {
        setValue("category", event.target.value as FeedbackCategoryEnum, { shouldValidate: true });
    }, [setValue]);

    return {
        actions: { register, handleSubmit, watch, setValue, submit, selectCategory },
        computed: { defaultValues, isSubmitting: status === "pending" },
        state: { errors }
    };
};
