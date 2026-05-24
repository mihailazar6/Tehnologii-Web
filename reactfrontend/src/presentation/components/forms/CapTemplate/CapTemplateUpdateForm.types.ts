import { FormController } from "../FormController";
import {
    UseFormHandleSubmit,
    UseFormRegister,
    UseFormSetValue,
    UseFormWatch,
    FieldErrorsImpl,
    DeepRequired
} from "react-hook-form";

export type CapTemplateUpdateFormModel = {
    name: string;
    description: string;
    basePrice: number;
    file: File | null;
};

export type CapTemplateUpdateFormState = {
    errors: FieldErrorsImpl<DeepRequired<CapTemplateUpdateFormModel>>;
};

export type CapTemplateUpdateFormActions = {
    register: UseFormRegister<CapTemplateUpdateFormModel>;
    handleSubmit: UseFormHandleSubmit<CapTemplateUpdateFormModel>;
    setValue: UseFormSetValue<CapTemplateUpdateFormModel>;
    watch: UseFormWatch<CapTemplateUpdateFormModel>;
    submit: (body: CapTemplateUpdateFormModel) => void;
};

export type CapTemplateUpdateFormComputed = {
    defaultValues: CapTemplateUpdateFormModel;
    isSubmitting: boolean;
};

export type CapTemplateUpdateFormController = FormController<
    CapTemplateUpdateFormState,
    CapTemplateUpdateFormActions,
    CapTemplateUpdateFormComputed
>;
