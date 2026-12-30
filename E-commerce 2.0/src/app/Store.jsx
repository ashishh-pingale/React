import { configureStore } from "@reduxjs/toolkit";
import counterReducer from '../features/CounterSlice'
import authReducer from '../features/AuthSlice'

export const Store = configureStore({
    reducer : {
        counter : counterReducer,
        auth : authReducer
    }
})
