import { createSlice } from "@reduxjs/toolkit";

const calculatorSlice = createSlice({
    name: "calculator",
    initialState: {
        input: "",
        result: "0",
    },
    reducers: {
        addValue: (state, action) => {
            state.input += action.payload;
        },
        clearAll: (state) => {
            state.input = "";
            state.result = "0";
        },
        deleteLast: (state) => {
            if (state.input.length > 0) {
                state.input = state.input.slice(0, -1);
            }
        },
        calculate: (state) => {
            try {
                state.result = eval(state.input).toString();
            } catch {
                state.result = "Error";
            }
        },
    },
});

export const calculatorActions  = calculatorSlice.actions;
const calculatorReducer = calculatorSlice.reducer;
export default calculatorReducer; 
