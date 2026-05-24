import {LoginRecord, RegisterRecord} from "../client/models";
import {AuthorizationApi} from "../client/apis";
import {Configuration} from "../client";
import {useMutation} from "@tanstack/react-query";

const api = () => new AuthorizationApi(new Configuration({ basePath: import.meta.env.VITE_APP_API_BASE_URL }));

/**
 * Use constants to identify mutations and queries.
 */
const loginMutationKey = "loginMutation";
const registerMutationKey = "registerMutation";

/**
 * Returns the object with the callbacks that can be used for the React Query API, in this case just to log in the user.
 */
export const useLogin = () => {
    return useMutation({ // Return the mutation object.
        mutationKey: [loginMutationKey], // Add the key to identify the mutation.
        mutationFn: (loginRecord: LoginRecord) => api().apiAuthorizationLoginPost({loginRecord}) // Add the mutation callback by using the generated client code and adapt it.
    })
}

export const useRegister = () => {
    return useMutation({
        mutationKey: [registerMutationKey],
        mutationFn: (registerRecord: RegisterRecord) => api().apiAuthorizationRegisterPost({registerRecord})
    })
}