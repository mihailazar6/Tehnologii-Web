import { CheckoutFormController, CheckoutFormModel } from "./CheckoutForm.types";
import { yupResolver } from "@hookform/resolvers/yup";
import { useIntl } from "react-intl";
import * as yup from "yup";
import { useForm } from "react-hook-form";
import { useCallback } from "react";
import { useAppDispatch, useAppSelector } from "@application/store";
import { clearCart } from "@application/state-slices";
import { useAddOrder } from "@infrastructure/apis/api-management";
import { toast } from "react-toastify";

const getDefaultValues = (): CheckoutFormModel => ({
    fullName: "",
    phone: "",
    country: "",
    city: "",
    street: "",
    zipCode: ""
});

const useInitCheckoutForm = () => {
    const { formatMessage } = useIntl();
    const defaultValues = getDefaultValues();

    const requiredMsg = (fieldId: string) =>
        formatMessage(
            { id: "globals.validations.requiredField" },
            { fieldName: formatMessage({ id: fieldId }) }
        );

    const schema = yup.object().shape({
        fullName: yup.string().required(requiredMsg("globals.fullName")).default(defaultValues.fullName),
        phone: yup.string().required(requiredMsg("globals.phone")).default(defaultValues.phone),
        country: yup.string().required(requiredMsg("globals.country")).default(defaultValues.country),
        city: yup.string().required(requiredMsg("globals.city")).default(defaultValues.city),
        street: yup.string().required(requiredMsg("globals.street")).default(defaultValues.street),
        zipCode: yup.string().required(requiredMsg("globals.zipCode")).default(defaultValues.zipCode)
    });

    return { defaultValues, resolver: yupResolver(schema) };
};

export const useCheckoutFormController = (onComplete?: () => void): CheckoutFormController => {
    const { formatMessage } = useIntl();
    const { defaultValues, resolver } = useInitCheckoutForm();
    const items = useAppSelector(x => x.cartReducer.items);
    const dispatch = useAppDispatch();
    const { mutateAsync: addOrder, status } = useAddOrder();

    const total = items.reduce((s, i) => s + i.unitPrice * i.quantity, 0);

    const submit = useCallback(async (data: CheckoutFormModel) => {
        try {
            await addOrder({
                deliveryAddress: data,
                items: items.map(i => ({
                    quantity: i.quantity,
                    preDesignedCapId: i.preDesignedCapId ?? null,
                    customCapId: i.customCapId ?? null
                }))
            });
            dispatch(clearCart());
            toast(formatMessage({ id: "notifications.messages.orderPlaced" }));
            if (onComplete) onComplete();
        } catch {
            toast.error(formatMessage({ id: "notifications.errors.cannotAdd" }));
        }
    }, [addOrder, items, dispatch, onComplete, formatMessage]);

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm<CheckoutFormModel>({ defaultValues, resolver });

    return {
        actions: { register, handleSubmit, submit },
        computed: { defaultValues, isSubmitting: status === "pending", total },
        state: { errors }
    };
};
