import { APP_URL } from "@/constant/config"
import { Login } from "@/types/Login"
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"

export const loginApi = createApi({
    reducerPath: "loginApi",
    baseQuery: fetchBaseQuery({ baseUrl: `${APP_URL}/login`, credentials: "include" }),
    tagTypes: ["login"],
    endpoints: (builder) => {
        return {
            getUsers: builder.query<Login[], void>({
                query: () => {
                    return {
                        url: "/",
                        method: "GET"
                    }
                },
                providesTags: ["login"]
            }),
            addUser: builder.mutation<void, Login>({
                query: loginData => {
                    return {
                        url: "/create",
                        method: "POST",
                        body: loginData
                    }
                },
                invalidatesTags: ["login"]
            }),
            updateUser: builder.mutation<void, Login>({
                query: loginData => {
                    return {
                        url: "/update/" + loginData._id as string,
                        method: "PATCH",
                        body: loginData
                    }
                },
                invalidatesTags: ["login"]
            }),
            deleteUser: builder.mutation<void, string>({
                query: _id => {
                    return {
                        url: "/delete/" + _id,
                        method: "DELETE",
                    }
                },
                invalidatesTags: ["login"]
            }),

        }
    }
})

export const { useGetUsersQuery, useAddUserMutation, useUpdateUserMutation, useDeleteUserMutation } = loginApi
