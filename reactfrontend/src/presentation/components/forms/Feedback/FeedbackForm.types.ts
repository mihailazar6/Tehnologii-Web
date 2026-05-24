import { FormController } from "../FormController";
import {
    UseFormHandleSubmit,
    UseFormRegister,
    UseFormWatch,
    UseFormSetValue,
    FieldErrorsImpl,
    DeepRequired
} from "react-hook-form";
import { SelectChangeEvent } from "@mui/material";
import { FeedbackCategoryEnum } from "@infrastructure/apis/client";

export type FeedbackFormModel = {
    category: FeedbackCategoryEnum | "";
    rating: number;
    isAnonymous: boolean;
    comments: string;
};

export type FeedbackFormState = {
    errors: FieldErrorsImpl<DeepRequired<FeedbackFormModel>>;
};

export type FeedbackFormActions = {
    register: UseFormRegister<FeedbackFormModel>;
    watch: UseFormWatch<FeedbackFormModel>;
    setValue: UseFormSetValue<FeedbackFormModel>;
    handleSubmit: UseFormHandleSubmit<FeedbackFormModel>;
    submit: (body: FeedbackFormModel) => void;
    selectCategory: (event: SelectChangeEvent<FeedbackCategoryEnum | "">) => void;
};

export type FeedbackFormComputed = {
    defaultValues: FeedbackFormModel;
    isSubmitting: boolean;
};

export type FeedbackFormController = FormController<
    FeedbackFormState,
    FeedbackFormActions,
    FeedbackFormComputed
>;
