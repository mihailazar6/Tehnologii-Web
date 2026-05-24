import {useAppSelector} from "@application/store";
import {Configuration, FeedbackAddRecord, FeedbackApi} from "../client";
import {useMutation, useQuery} from "@tanstack/react-query";

const addFeedbackMutationKey = "addFeedbackMutation";
const getAllFeedbackQueryKey = "getAllFeedbackQuery";

const getFactory = (token: string | null) => new FeedbackApi(new Configuration({accessToken: token ?? ""}));

export const useAddFeedback = () => {
    const {token} = useAppSelector(x => x.profileReducer);

    return useMutation({
        mutationKey: [addFeedbackMutationKey, token],
        mutationFn: async (feedbackAddRecord: FeedbackAddRecord) =>
            await getFactory(token).apiFeedbackAddPost({feedbackAddRecord})
    })
}

export const useGetAllFeedback = (page: number, pageSize: number, search: string = "") => {
    const {token} = useAppSelector(x => x.profileReducer);

    return {
        ...useQuery({
            queryKey: [getAllFeedbackQueryKey, token, page, pageSize, search],
            queryFn: async () => await getFactory(token).apiFeedbackGetPageGet({page, pageSize, search}),
            refetchOnWindowFocus: false
        }),
        queryKey: getAllFeedbackQueryKey
    };
}
