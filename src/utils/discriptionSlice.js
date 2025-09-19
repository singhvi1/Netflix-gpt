import { createSlice } from "@reduxjs/toolkit";

const discriptionSlice=createSlice({
    name:"discription",
    initialState:{
        movie:null,
        showDiscription:false,
    },
    reducers:{
        addMovie:(state,action)=>{
            state.movie=action.payload;
            state.showDiscription=true
        },
        clearMovie:(state)=>{
            state.movie=null;
            state.showDiscription=false;
        }
    }

})

export const {addMovie,clearMovie} =discriptionSlice.actions
export default discriptionSlice.reducer