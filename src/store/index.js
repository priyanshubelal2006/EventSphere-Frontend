import { configureStore } from "@reduxjs/toolkit";
import favoriteReducer from "./slices/favouriteSlice"


export const store = configureStore({
    reducer: {
        favorites: favoriteReducer,
       
    }
});