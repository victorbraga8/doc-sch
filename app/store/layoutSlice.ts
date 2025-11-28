import { createSlice } from "@reduxjs/toolkit"

const initialState: any = { value: null }

export const layoutSlice = createSlice({
  name: 'layout',
  initialState,
  reducers: {
    setPadding(state: any, action: any) {
      state.value = action.payload
    }
  }
})


export const { setPadding } = layoutSlice.actions;
export default layoutSlice.reducer