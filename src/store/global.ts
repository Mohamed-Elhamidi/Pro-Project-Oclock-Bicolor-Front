import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  token: null
}
const globalStateSlice = createSlice({
  name: 'global',
  initialState,
  reducers: {
    setToken: (state, action) => {
      state.token = action.payload
    }
  }
})

export default globalStateSlice.reducer

export const {
  setToken
} = globalStateSlice.actions