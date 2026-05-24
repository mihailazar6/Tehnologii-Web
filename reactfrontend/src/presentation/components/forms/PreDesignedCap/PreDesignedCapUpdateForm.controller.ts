import { PreDesignedCapUpdateFormController, PreDesignedCapUpdateFormModel } from "./PreDesignedCapUpdateForm.types";
import { yupResolver } from "@hookform/resolvers/yup";
import { useIntl } from "react-intl";
import * as yup from "yup";
import { useForm } from "react-hook-form";
import { useUpdatePreDesignedCap } from "@infrastructure/apis/api-management";
import { useCallback } from "react";
import { PreDesignedCapRecord } from "@infrastructure/apis/client";

const useInitPreDesignedCapUpdateForm = (initial: PreDesignedCapRecord) => {
    const { formatMessage } = useIntl();

    const defaultValues: PreDesignedCapUpdateFormModel = {
        name: initial.name ?? "",
        description: initial.description ?? "",
        price: initial.price ?? 0,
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
        price: yup.number()
            .typeError(requiredMsg("globals.price"))
            .min(0)
            .required(requiredMsg("globals.price"))
            .default(defaultValues.price),
        file: yup.mixed<File>().nullable().default(defaultValues.file)
    });

    return { defaultValues, resolver: yupResolver(schema as any) };
};

export const usePreDesignedCapUpdateFormController = (
    initial: PreDesignedCapRecord,
    onSubmit?: () => void
): PreDesignedCapUpdateFormController => {
    const { defaultValues, resolver } = useInitPreDesignedCapUpdateForm(initial);
    const { mutateAsync: update, status } = useUpdatePreDesignedCap();

    const submit = useCallback((data: PreDesignedCapUpdateFormModel) =>
        update({
            id: initial.id ?? "",
            name: data.name,
            description: data.description,
            price: data.price,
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
    } = useForm<PreDesignedCapUpdateFormModel>({ defaultValues, resolver });

    return {
        actions: { register, handleSubmit, setValue, watch, submit },
        computed: { defaultValues, isSubmitting: status === "pending" },
        state: { errors }
    };
};
