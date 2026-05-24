import { RegisterFormController, RegisterFormModel } from "./RegisterForm.types";
import { yupResolver } from "@hookform/resolvers/yup";
import { useIntl } from "react-intl";
import * as yup from "yup";
import { useForm } from "react-hook-form";
import { useLogin, useRegister } from "@infrastructure/apis/api-management";
import { useCallback } from "react";
import { useAppRouter } from "@infrastructure/hooks/useAppRouter";
import { useAppDispatch } from "@application/store";
import { setToken } from "@application/state-slices";
import { toast } from "react-toastify";

const useInitRegisterForm = () => {
    const { formatMessage } = useIntl();
    const defaultValues: RegisterFormModel = {
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
    };

    const schema = yup.object().shape({
        name: yup.string()
            .required(formatMessage({ id: "globals.validations.requiredField" },
                { fieldName: formatMessage({ id: "globals.name" }) }))
            .default(defaultValues.name),
        email: yup.string()
            .email()
            .required(formatMessage({ id: "globals.validations.requiredField" },
                { fieldName: formatMessage({ id: "globals.email" }) }))
            .default(defaultValues.email),
        password: yup.string()
            .min(6, formatMessage({ id: "globals.validations.passwordTooShort" }))
            .required(formatMessage({ id: "globals.validations.requiredField" },
                { fieldName: formatMessage({ id: "globals.password" }) }))
            .default(defaultValues.password),
        confirmPassword: yup.string()
            .oneOf([yup.ref("password")], formatMessage({ id: "globals.validations.passwordsMustMatch" }))
            .required(formatMessage({ id: "globals.validations.requiredField" },
                { fieldName: formatMessage({ id: "globals.confirmPassword" }) }))
            .default(defaultValues.confirmPassword)
    });

    return { defaultValues, resolver: yupResolver(schema) };
};

export const useRegisterFormController = (): RegisterFormController => {
    const { formatMessage } = useIntl();
    const { defaultValues, resolver } = useInitRegisterForm();
    const { redirectToHome } = useAppRouter();
    const { mutateAsync: registerUser, status: registerStatus } = useRegister();
    const { mutateAsync: login, status: loginStatus } = useLogin();
    const dispatch = useAppDispatch();

    const submit = useCallback(async (data: RegisterFormModel) => {
        await registerUser({ name: data.name, email: data.email, password: data.password });
        const result = await login({ email: data.email, password: data.password });
        dispatch(setToken(result.response?.token ?? ""));
        toast(formatMessage({ id: "notifications.messages.registerSuccess" }));
        redirectToHome();
    }, [registerUser, login, dispatch, redirectToHome, formatMessage]);

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm<RegisterFormModel>({ defaultValues, resolver });

    return {
        actions: { handleSubmit, submit, register },
        computed: {
            defaultValues,
            isSubmitting: registerStatus === "pending" || loginStatus === "pending"
        },
        state: { errors }
    };
};
