//TODO quoteSlice create don't forget action and reducer
// name : 'quote'


import {createSlice} from "@reduxjs/toolkit";

const quoteSlice = createSlice ({
    name: 'quote',
    initialState :"Winter in comming ...",
    reducers : {
        putQuote: (state, action) => action.payload
    }

})

export const {putQuote} = quoteSlice.actions;
export default quoteSlice.reducer;