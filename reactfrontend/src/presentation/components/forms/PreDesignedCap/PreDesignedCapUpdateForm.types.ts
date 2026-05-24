import { FormController } from "../FormController";
import {
    UseFormHandleSubmit,
    UseFormRegister,
    UseFormSetValue,
    UseFormWatch,
    FieldErrorsImpl,
    DeepRequired
} from "react-hook-form";

export type PreDesignedCapUpdateFormModel = {
    name: string;
    description: string;
    price: number;
    file: File | null;
};

export type PreDesignedCapUpdateFormState = {
    errors: FieldErrorsImpl<DeepRequired<PreDesignedCapUpdateFormModel>>;
};

export type PreDesignedCapUpdateFormActions = {
    register: UseFormRegister<PreDesignedCapUpdateFormModel>;
    handleSubmit: UseFormHandleSubmit<PreDesignedCapUpdateFormModel>;
    setValue: UseFormSetValue<PreDesignedCapUpdateFormModel>;
    watch: UseFormWatch<PreDesignedCapUpdateFormModel>;
    submit: (body: PreDesignedCapUpdateFormModel) => void;
};

export type PreDesignedCapUpdateFormComputed = {
    defaultValues: PreDesignedCapUpdateFormModel;
    isSubmitting: boolean;
};

export type PreDesignedCapUpdateFormController = FormController<
    PreDesignedCapUpdateFormState,
    PreDesignedCapUpdateFormActions,
    PreDesignedCapUpdateFormComputed
>;
