import { PreDesignedCapAddFormController, PreDesignedCapAddFormModel } from "./PreDesignedCapAddForm.types";
import { yupResolver } from "@hookform/resolvers/yup";
import { useIntl } from "react-intl";
import * as yup from "yup";
import { useForm } from "react-hook-form";
import { useAddPreDesignedCap } from "@infrastructure/apis/api-management";
import { useCallback } from "react";

const getDefaultValues = (): PreDesignedCapAddFormModel => ({
    name: "",
    description: "",
    price: 0,
    file: null
});

const useInitPreDesignedCapAddForm = () => {
    const { formatMessage } = useIntl();
    const defaultValues = getDefaultValues();

    const requiredMsg = (fieldId: string) =>
        formatMessage(
            { id: "globals.validations.requiredField" },
            { fieldName: formatMessage({ id: fieldId }) }
        );

    const schema = yup.object().shape({
        name: yup.string().required(requiredMsg("globals.name")).default(defaultValues.name),
        description: yup.string().required(requiredMsg("globals.description")).default(defaultValues.description),
        price: yup.number()
            .typeError(requiredMsg("globals.price"))
            .min(0)
            .required(requiredMsg("globals.price"))
            .default(defaultValues.price),
        file: yup.mixed<File>()
            .required(requiredMsg("globals.designFile"))
            .test("not-null", requiredMsg("globals.designFile"), (v) => v != null)
            .default(defaultValues.file)
    });

    return { defaultValues, resolver: yupResolver(schema as any) };
};

export const usePreDesignedCapAddFormController = (onSubmit?: () => void): PreDesignedCapAddFormController => {
    const { defaultValues, resolver } = useInitPreDesignedCapAddForm();
    const { mutateAsync: add, status } = useAddPreDesignedCap();

    const submit = useCallback((data: PreDesignedCapAddFormModel) =>
        add({
            name: data.name,
            description: data.description,
            price: data.price,
            file: data.file ?? undefined
        }).then(() => {
            if (onSubmit) onSubmit();
        }), [add, onSubmit]);

    const {
        register,
        handleSubmit,
        setValue,
        watch,
        formState: { errors }
    } = useForm<PreDesignedCapAddFormModel>({ defaultValues, resolver });

    return {
        actions: { register, handleSubmit, setValue, watch, submit },
        computed: { defaultValues, isSubmitting: status === "pending" },
        state: { errors }
    };
};
