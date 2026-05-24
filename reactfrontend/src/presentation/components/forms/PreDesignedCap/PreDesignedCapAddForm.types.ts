import { FormController } from "../FormController";
import {
    UseFormHandleSubmit,
    UseFormRegister,
    UseFormSetValue,
    UseFormWatch,
    FieldErrorsImpl,
    DeepRequired
} from "react-hook-form";

export type PreDesignedCapAddFormModel = {
    name: string;
    description: string;
    price: number;
    file: File | null;
};

export type PreDesignedCapAddFormState = {
    errors: FieldErrorsImpl<DeepRequired<PreDesignedCapAddFormModel>>;
};

export type PreDesignedCapAddFormActions = {
    register: UseFormRegister<PreDesignedCapAddFormModel>;
    handleSubmit: UseFormHandleSubmit<PreDesignedCapAddFormModel>;
    setValue: UseFormSetValue<PreDesignedCapAddFormModel>;
    watch: UseFormWatch<PreDesignedCapAddFormModel>;
    submit: (body: PreDesignedCapAddFormModel) => void;
};

export type PreDesignedCapAddFormComputed = {
    defaultValues: PreDesignedCapAddFormModel;
    isSubmitting: boolean;
};

export type PreDesignedCapAddFormController = FormController<
    PreDesignedCapAddFormState,
    PreDesignedCapAddFormActions,
    PreDesignedCapAddFormComputed
>;
