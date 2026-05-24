import { CapTemplateAddFormController, CapTemplateAddFormModel } from "./CapTemplateAddForm.types";
import { yupResolver } from "@hookform/resolvers/yup";
import { useIntl } from "react-intl";
import * as yup from "yup";
import { useForm } from "react-hook-form";
import { useAddCapTemplate } from "@infrastructure/apis/api-management";
import { useCallback } from "react";

const getDefaultValues = (): CapTemplateAddFormModel => ({
    name: "",
    description: "",
    basePrice: 0,
    file: null
});

const useInitCapTemplateAddForm = () => {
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
        basePrice: yup.number()
            .typeError(requiredMsg("globals.basePrice"))
            .min(0)
            .required(requiredMsg("globals.basePrice"))
            .default(defaultValues.basePrice),
        file: yup.mixed<File>()
            .required(requiredMsg("globals.designFile"))
            .test("not-null", requiredMsg("globals.designFile"), (v) => v != null)
            .default(defaultValues.file)
    });

    return { defaultValues, resolver: yupResolver(schema as any) };
};

export const useCapTemplateAddFormController = (onSubmit?: () => void): CapTemplateAddFormController => {
    const { defaultValues, resolver } = useInitCapTemplateAddForm();
    const { mutateAsync: add, status } = useAddCapTemplate();

    const submit = useCallback((data: CapTemplateAddFormModel) =>
        add({
            name: data.name,
            description: data.description,
            basePrice: data.basePrice,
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
    } = useForm<CapTemplateAddFormModel>({ defaultValues, resolver });

    return {
        actions: { register, handleSubmit, setValue, watch, submit },
        computed: { defaultValues, isSubmitting: status === "pending" },
        state: { errors }
    };
};
