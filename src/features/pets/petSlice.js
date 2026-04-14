import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  getPetsAPI,
  createPetAPI,
  toggleStatusAPI,
} from "./petAPI";

export const getPets = createAsyncThunk("pets/get", getPetsAPI);
export const createPet = createAsyncThunk("pets/create", createPetAPI);
export const toggleStatus = createAsyncThunk(
  "pets/toggle",
  toggleStatusAPI
);

const petSlice = createSlice({
  name: "pets",
  initialState: { list: [] },
  extraReducers: (builder) => {
    builder
      .addCase(getPets.fulfilled, (state, action) => {
        state.list = action.payload;
      })
      .addCase(createPet.fulfilled, (state, action) => {
        state.list.push(action.payload);
      })
      .addCase(toggleStatus.fulfilled, (state, action) => {
        const i = state.list.findIndex(
          (p) => p.id === action.payload.id
        );
        state.list[i] = action.payload;
      });
  },
});

export default petSlice.reducer;