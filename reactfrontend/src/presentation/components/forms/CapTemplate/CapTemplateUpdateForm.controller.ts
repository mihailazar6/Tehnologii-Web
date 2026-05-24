import { CapTemplateUpdateFormController, CapTemplateUpdateFormModel } from "./CapTemplateUpdateForm.types";
import { yupResolver } from "@hookform/resolvers/yup";
import { useIntl } from "react-intl";
import * as yup from "yup";
import { useForm } from "react-hook-form";
import { useUpdateCapTemplate } from "@infrastructure/apis/api-management";
import { useCallback } from "react";
import { CapTemplateRecord } from "@infrastructure/apis/client";

const useInitCapTemplateUpdateForm = (initial: CapTemplateRecord) => {
    const { formatMessage } = useIntl();

    const defaultValues: CapTemplateUpdateFormModel = {
        name: initial.name ?? "",
        description: initial.description ?? "",
        basePrice: initial.basePrice ?? 0,
        file: null
    };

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
        file: yup.mixed<File>().nullable().default(defaultValues.file)
    });

    return { defaultValues, resolver: yupResolver(schema as any) };
};

export const useCapTemplateUpdateFormController = (
    initial: CapTemplateRecord,
    onSubmit?: () => void
): CapTemplateUpdateFormController => {
    const { defaultValues, resolver } = useInitCapTemplateUpdateForm(initial);
    const { mutateAsync: update, status } = useUpdateCapTemplate();

    const submit = useCallback((data: CapTemplateUpdateFormModel) =>
        update({
            id: initial.id ?? "",
            name: data.name,
            description: data.description,
            basePrice: data.basePrice,
            file: data.file ?? undefined
        }).then(() => {
            if (onSubmit) onSubmit();
        }), [update, onSubmit, initial.id]);

    const {
        register,
        handleSubmit,
        setValue,
        watch,
        formState: { errors }
    } = useForm<CapTemplateUpdateFormModel>({ defaultValues, resolver });

    return {
        actions: { register, handleSubmit, setValue, watch, submit },
        computed: { defaultValues, isSubmitting: status === "pending" },
        state: { errors }
    };
};
