import { FormController } from "../FormController";
import {
    UseFormHandleSubmit,
    UseFormRegister,
    UseFormSetValue,
    UseFormWatch,
    FieldErrorsImpl,
    DeepRequired
} from "react-hook-form";

export type CustomCapAddFormModel = {
    name: string;
    notes: string;
    file: File | null;
};

export type CustomCapAddFormState = {
    errors: FieldErrorsImpl<DeepRequired<CustomCapAddFormModel>>;
};

export type CustomCapAddFormActions = {
    register: UseFormRegister<CustomCapAddFormModel>;
    handleSubmit: UseFormHandleSubmit<CustomCapAddFormModel>;
    setValue: UseFormSetValue<CustomCapAddFormModel>;
    watch: UseFormWatch<CustomCapAddFormModel>;
    submit: (body: CustomCapAddFormModel) => void;
};

export type CustomCapAddFormComputed = {
    defaultValues: CustomCapAddFormModel;
    isSubmitting: boolean;
};

export type CustomCapAddFormController = FormController<
    CustomCapAddFormState,
    CustomCapAddFormActions,
    CustomCapAddFormComputed
>;
