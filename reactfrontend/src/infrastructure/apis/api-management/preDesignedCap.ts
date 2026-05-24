import {useAppSelector} from "@application/store";
import {Configuration, PreDesignedCapApi} from "../client";
import {ApiPreDesignedCapAddPostRequest, ApiPreDesignedCapUpdatePutRequest} from "../client/apis/PreDesignedCapApi";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";

const getPreDesignedCapsQueryKey = "getPreDesignedCapsQuery";
const getPreDesignedCapQueryKey = "getPreDesignedCapQuery";
const addPreDesignedCapMutationKey = "addPreDesignedCapMutation";
const updatePreDesignedCapMutationKey = "updatePreDesignedCapMutation";
const deletePreDesignedCapMutationKey = "deletePreDesignedCapMutation";

const getFactory = (token: string | null) => new PreDesignedCapApi(new Configuration({accessToken: token ?? ""}));

export const getPreDesignedCapImageUrl = (id: string) =>
    `${import.meta.env.VITE_APP_API_BASE_URL}/api/PreDesignedCap/Image/${id}`;

export const useGetPreDesignedCaps = (page: number, pageSize: number, search: string = "") => {
    const {token} = useAppSelector(x => x.profileReducer);

    return {
        ...useQuery({
            queryKey: [getPreDesignedCapsQueryKey, token, page, pageSize, search],
            queryFn: async () => await getFactory(token).apiPreDesignedCapGetPageGet({page, pageSize, search}),
            refetchOnWindowFocus: false
        }),
        queryKey: getPreDesignedCapsQueryKey
    };
}

export const useGetPreDesignedCap = (id: string | undefined) => {
    const {token} = useAppSelector(x => x.profileReducer);

    return {
        ...useQuery({
            queryKey: [getPreDesignedCapQueryKey, token, id],
            queryFn: async () => await getFactory(token).apiPreDesignedCapGetByIdIdGet({id: id ?? ""}),
            enabled: !!id,
            refetchOnWindowFocus: false
        }),
        queryKey: getPreDesignedCapQueryKey
    };
}

export const useAddPreDesignedCap = () => {
    const {token} = useAppSelector(x => x.profileReducer);
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey: [addPreDesignedCapMutationKey, token],
        mutationFn: async (request: ApiPreDesignedCapAddPostRequest) => {
            const result = await getFactory(token).apiPreDesignedCapAddPost(request);
            await queryClient.invalidateQueries({queryKey: [getPreDesignedCapsQueryKey], type: "all"});
            return result;
        }
    })
}

export const useUpdatePreDesignedCap = () => {
    const {token} = useAppSelector(x => x.profileReducer);
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey: [updatePreDesignedCapMutationKey, token],
        mutationFn: async (request: ApiPreDesignedCapUpdatePutRequest) => {
            const result = await getFactory(token).apiPreDesignedCapUpdatePut(request);
            await queryClient.invalidateQueries({queryKey: [getPreDesignedCapsQueryKey], type: "all"});
            return result;
        }
    })
}

export const useDeletePreDesignedCap = () => {
    const {token} = useAppSelector(x => x.profileReducer);
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey: [deletePreDesignedCapMutationKey, token],
        mutationFn: async (id: string) => {
            const result = await getFactory(token).apiPreDesignedCapDeleteIdDelete({id});
            await queryClient.invalidateQueries({queryKey: [getPreDesignedCapsQueryKey], type: "all"});
            return result;
        }
    })
}
