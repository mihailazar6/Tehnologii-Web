import {useAppSelector} from "@application/store";
import {Configuration, CustomCapApi, ApiCustomCapAddPostRequest} from "../client";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";

const getMyCustomCapsQueryKey = "getMyCustomCapsQuery";
const addCustomCapMutationKey = "addCustomCapMutation";

const getFactory = (token: string | null) => new CustomCapApi(new Configuration({accessToken: token ?? ""}));

export const getCustomCapImageUrl = (id: string) =>
    `${import.meta.env.VITE_APP_API_BASE_URL}/api/CustomCap/Image/${id}`;

export const useGetMyCustomCaps = (page: number, pageSize: number, search: string = "") => {
    const {token} = useAppSelector(x => x.profileReducer);

    return {
        ...useQuery({
            queryKey: [getMyCustomCapsQueryKey, token, page, pageSize, search],
            queryFn: async () => await getFactory(token).apiCustomCapGetMineGet({page, pageSize, search}),
            refetchOnWindowFocus: false
        }),
        queryKey: getMyCustomCapsQueryKey
    };
}

export const useAddCustomCap = () => {
    const {token} = useAppSelector(x => x.profileReducer);
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey: [addCustomCapMutationKey, token],
        mutationFn: async (request: ApiCustomCapAddPostRequest) => {
            const result = await getFactory(token).apiCustomCapAddPost(request);
            await queryClient.invalidateQueries({queryKey: [getMyCustomCapsQueryKey], type: "all"});
            return result;
        }
    })
}

export const fetchLatestCustomCap = async (token: string | null) => {
    const result = await getFactory(token).apiCustomCapGetMineGet({page: 1, pageSize: 1});
    const items = result?.response?.data ?? [];
    return items.length > 0 ? items[0] : null;
}
