import {useAppSelector} from "@application/store";
import {Configuration, OrderAddRecord, OrderApi, OrderStatusUpdateRecord} from "../client";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";

const getMyOrdersQueryKey = "getMyOrdersQuery";
const getAllOrdersQueryKey = "getAllOrdersQuery";
const addOrderMutationKey = "addOrderMutation";
const updateOrderStatusMutationKey = "updateOrderStatusMutation";

const getFactory = (token: string | null) => new OrderApi(new Configuration({accessToken: token ?? ""}));

export const useGetMyOrders = (page: number, pageSize: number, search: string = "") => {
    const {token} = useAppSelector(x => x.profileReducer);

    return {
        ...useQuery({
            queryKey: [getMyOrdersQueryKey, token, page, pageSize, search],
            queryFn: async () => await getFactory(token).apiOrderGetMineGet({page, pageSize, search}),
            refetchOnWindowFocus: false
        }),
        queryKey: getMyOrdersQueryKey
    };
}

export const useGetAllOrders = (page: number, pageSize: number, search: string = "") => {
    const {token} = useAppSelector(x => x.profileReducer);

    return {
        ...useQuery({
            queryKey: [getAllOrdersQueryKey, token, page, pageSize, search],
            queryFn: async () => await getFactory(token).apiOrderGetAllGet({page, pageSize, search}),
            refetchOnWindowFocus: false
        }),
        queryKey: getAllOrdersQueryKey
    };
}

export const useAddOrder = () => {
    const {token} = useAppSelector(x => x.profileReducer);
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey: [addOrderMutationKey, token],
        mutationFn: async (orderAddRecord: OrderAddRecord) => {
            const result = await getFactory(token).apiOrderAddPost({orderAddRecord});
            await queryClient.invalidateQueries({queryKey: [getMyOrdersQueryKey], type: "all"});
            return result;
        }
    })
}

export const useUpdateOrderStatus = () => {
    const {token} = useAppSelector(x => x.profileReducer);
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey: [updateOrderStatusMutationKey, token],
        mutationFn: async (orderStatusUpdateRecord: OrderStatusUpdateRecord) => {
            const result = await getFactory(token).apiOrderUpdateStatusPut({orderStatusUpdateRecord});
            await queryClient.invalidateQueries({queryKey: [getAllOrdersQueryKey], type: "all"});
            await queryClient.invalidateQueries({queryKey: [getMyOrdersQueryKey], type: "all"});
            return result;
        }
    })
}
