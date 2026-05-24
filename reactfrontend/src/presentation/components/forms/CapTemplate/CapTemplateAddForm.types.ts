import { FormController } from "../FormController";
import {
    UseFormHandleSubmit,
    UseFormRegister,
    UseFormSetValue,
    UseFormWatch,
    FieldErrorsImpl,
    DeepRequired
} from "react-hook-form";

export type CapTemplateAddFormModel = {
    name: string;
    description: string;
    basePrice: number;
    file: File | null;
};

export type CapTemplateAddFormState = {
    errors: FieldErrorsImpl<DeepRequired<CapTemplateAddFormModel>>;
};

export type CapTemplateAddFormActions = {
    register: UseFormRegister<CapTemplateAddFormModel>;
    handleSubmit: UseFormHandleSubmit<CapTemplateAddFormModel>;
    setValue: UseFormSetValue<CapTemplateAddFormModel>;
    watch: UseFormWatch<CapTemplateAddFormModel>;
    submit: (body: CapTemplateAddFormModel) => void;
};

export type CapTemplateAddFormComputed = {
    defaultValues: CapTemplateAddFormModel;
    isSubmitting: boolean;
};

export type CapTemplateAddFormController = FormController<
    CapTemplateAddFormState,
    CapTemplateAddFormActions,
    CapTemplateAddFormComputed
>;
