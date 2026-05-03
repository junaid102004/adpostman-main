import { createSlice, type PayloadAction } from "@reduxjs/toolkit"

interface ConstantDataState {
  [key: string]: any
}

const initialState: ConstantDataState = {}

export const constantDataSlice = createSlice({
  name: "constantData",
  initialState,
  reducers: {
    updateConstantData: (state, action: PayloadAction<ConstantDataState>) => {
      return { ...state, ...action.payload }
    },
  },
})

export const { updateConstantData } = constantDataSlice.actions

export default constantDataSlice.reducer

