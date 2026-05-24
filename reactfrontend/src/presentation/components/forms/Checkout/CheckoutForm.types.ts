import { FormController } from "../FormController";
import {
    UseFormHandleSubmit,
    UseFormRegister,
    FieldErrorsImpl,
    DeepRequired
} from "react-hook-form";

export type CheckoutFormModel = {
    fullName: string;
    phone: string;
    country: string;
    city: string;
    street: string;
    zipCode: string;
};

export type CheckoutFormState = {
    errors: FieldErrorsImpl<DeepRequired<CheckoutFormModel>>;
};

export type CheckoutFormActions = {
    register: UseFormRegister<CheckoutFormModel>;
    handleSubmit: UseFormHandleSubmit<CheckoutFormModel>;
    submit: (body: CheckoutFormModel) => void;
};

export type CheckoutFormComputed = {
    defaultValues: CheckoutFormModel;
    isSubmitting: boolean;
    total: number;
};

export type CheckoutFormController = FormController<CheckoutFormState, CheckoutFormActions, CheckoutFormComputed>;
