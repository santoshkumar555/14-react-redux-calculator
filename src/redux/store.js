import { configureStore } from "@reduxjs/toolkit";
import calculatorReducer from "./slice/calculatorSlice";

const store = configureStore({
    reducer: {
        calculator: calculatorReducer, 
    },
});

export default store;
