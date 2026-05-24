import { CustomCapAddFormController, CustomCapAddFormModel } from "./CustomCapAddForm.types";
import { yupResolver } from "@hookform/resolvers/yup";
import { useIntl } from "react-intl";
import * as yup from "yup";
import { useForm } from "react-hook-form";
import { useAddCustomCap, fetchLatestCustomCap, getCustomCapImageUrl } from "@infrastructure/apis/api-management";
import { useAppDispatch, useAppSelector } from "@application/store";
import { addToCart } from "@application/state-slices";
import { useCallback } from "react";
import { CapTemplateRecord } from "@infrastructure/apis/client";
import { toast } from "react-toastify";

const getDefaultValues = (): CustomCapAddFormModel => ({
    name: "",
    notes: "",
    file: null
});

const useInitCustomCapAddForm = () => {
    const { formatMessage } = useIntl();
    const defaultValues = getDefaultValues();

    const requiredMsg = (fieldId: string) =>
        formatMessage(
            { id: "globals.validations.requiredField" },
            { fieldName: formatMessage({ id: fieldId }) }
        );

    const schema = yup.object().shape({
        name: yup.string().required(requiredMsg("globals.name")).default(defaultValues.name),
        notes: yup.string().default(defaultValues.notes),
        file: yup.mixed<File>()
            .required(requiredMsg("globals.file"))
            .test("not-null", requiredMsg("globals.file"), (v) => v != null)
            .default(defaultValues.file)
    });

    return { defaultValues, resolver: yupResolver(schema as any) };
};

export const useCustomCapAddFormController = (template: CapTemplateRecord, onSubmit?: () => void): CustomCapAddFormController => {
    const { formatMessage } = useIntl();
    const { defaultValues, resolver } = useInitCustomCapAddForm();
    const { mutateAsync: add, status } = useAddCustomCap();
    const { token } = useAppSelector(x => x.profileReducer);
    const dispatch = useAppDispatch();

    const submit = useCallback(async (data: CustomCapAddFormModel) => {
        await add({
            name: data.name,
            notes: data.notes,
            capTemplateId: template.id,
            file: data.file ?? undefined
        });

        const latest = await fetchLatestCustomCap(token);
        if (!latest || !latest.id) {
            toast.error(formatMessage({ id: "notifications.errors.cannotAdd" }));
            return;
        }

        dispatch(addToCart({
            key: `custom:${latest.id}`,
            kind: "custom",
            customCapId: latest.id,
            name: latest.name ?? data.name,
            imagePath: getCustomCapImageUrl(latest.id),
            unitPrice: template.basePrice ?? 0,
            quantity: 1
        }));

        toast(formatMessage({ id: "notifications.messages.addedToCart" }));
        if (onSubmit) onSubmit();
    }, [add, onSubmit, template, token, dispatch, formatMessage]);

    const {
        register,
        handleSubmit,
        setValue,
        watch,
        formState: { errors }
    } = useForm<CustomCapAddFormModel>({ defaultValues, resolver });

    return {
        actions: { register, handleSubmit, setValue, watch, submit },
        computed: { defaultValues, isSubmitting: status === "pending" },
        state: { errors }
    };
};
