
import { createSlice } from '@reduxjs/toolkit'

//definir une objet dans typescript https://www.typescriptlang.org/docs/handbook/interfaces.html
interface GlobalState {
  token: string | null
  user: {
    username: string,
    roles: string[],
    exp: number
  } | null
}
const initialState: GlobalState = {
  token: null,
  //pour dispatcher le role de user ( voir parseToken)
  user: null
}
const globalStateSlice = createSlice({
  name: 'global',
  initialState,
  reducers: {
    setToken: (state, action) => {
      state.token = action.payload

    },
    setUser: (state, action) => {
      state.user = action.payload
    }

  }
})

export default globalStateSlice.reducer

export const { setToken, setUser } = globalStateSlice.actions

















// import { createSlice } from '@reduxjs/toolkit'

// const initialState = {
//   token: null
// }
// const globalStateSlice = createSlice({
//   name: 'global',
//   initialState,
//   reducers: {
//     setToken: (state, action) => {
//       state.token = action.payload
//     }
//   }
// })

// export default globalStateSlice.reducer

// export const { setToken } = globalStateSlice.actions