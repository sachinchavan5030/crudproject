import { configureStore } from "@reduxjs/toolkit";
import { loginApi } from "./apis/login.api";


const reduxStore = configureStore({
    reducer: {
        [loginApi.reducerPath]: loginApi.reducer,
    },
    middleware: def => def().concat(loginApi.middleware,)

})

export default reduxStore