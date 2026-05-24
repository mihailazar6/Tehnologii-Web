import {useAppSelector} from "@application/store";
import {CapTemplateApi, Configuration} from "../client";
import {ApiCapTemplateAddPostRequest, ApiCapTemplateUpdatePutRequest} from "../client/apis/CapTemplateApi";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";

const getCapTemplatesQueryKey = "getCapTemplatesQuery";
const getCapTemplateQueryKey = "getCapTemplateQuery";
const addCapTemplateMutationKey = "addCapTemplateMutation";
const updateCapTemplateMutationKey = "updateCapTemplateMutation";
const deleteCapTemplateMutationKey = "deleteCapTemplateMutation";

const getFactory = (token: string | null) => new CapTemplateApi(new Configuration({accessToken: token ?? ""}));

export const getCapTemplateImageUrl = (id: string) =>
    `${import.meta.env.VITE_APP_API_BASE_URL}/api/CapTemplate/Image/${id}`;

export const useGetCapTemplates = (page: number, pageSize: number, search: string = "") => {
    const {token} = useAppSelector(x => x.profileReducer);

    return {
        ...useQuery({
            queryKey: [getCapTemplatesQueryKey, token, page, pageSize, search],
            queryFn: async () => await getFactory(token).apiCapTemplateGetPageGet({page, pageSize, search}),
            refetchOnWindowFocus: false
        }),
        queryKey: getCapTemplatesQueryKey
    };
}

export const useGetCapTemplate = (id: string | undefined) => {
    const {token} = useAppSelector(x => x.profileReducer);

    return {
        ...useQuery({
            queryKey: [getCapTemplateQueryKey, token, id],
            queryFn: async () => await getFactory(token).apiCapTemplateGetByIdIdGet({id: id ?? ""}),
            enabled: !!id,
            refetchOnWindowFocus: false
        }),
        queryKey: getCapTemplateQueryKey
    };
}

export const useAddCapTemplate = () => {
    const {token} = useAppSelector(x => x.profileReducer);
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey: [addCapTemplateMutationKey, token],
        mutationFn: async (request: ApiCapTemplateAddPostRequest) => {
            const result = await getFactory(token).apiCapTemplateAddPost(request);
            await queryClient.invalidateQueries({queryKey: [getCapTemplatesQueryKey], type: "all"});
            return result;
        }
    })
}

export const useUpdateCapTemplate = () => {
    const {token} = useAppSelector(x => x.profileReducer);
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey: [updateCapTemplateMutationKey, token],
        mutationFn: async (request: ApiCapTemplateUpdatePutRequest) => {
            const result = await getFactory(token).apiCapTemplateUpdatePut(request);
            await queryClient.invalidateQueries({queryKey: [getCapTemplatesQueryKey], type: "all"});
            return result;
        }
    })
}

export const useDeleteCapTemplate = () => {
    const {token} = useAppSelector(x => x.profileReducer);
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey: [deleteCapTemplateMutationKey, token],
        mutationFn: async (id: string) => {
            const result = await getFactory(token).apiCapTemplateDeleteIdDelete({id});
            await queryClient.invalidateQueries({queryKey: [getCapTemplatesQueryKey], type: "all"});
            return result;
        }
    })
}
