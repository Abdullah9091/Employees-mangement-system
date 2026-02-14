import { configureStore } from "@reduxjs/toolkit"
import authReducer from "../Features/AuthSlice"
import employeeReducer from "../Features/addemployeeSlice";


export const store = configureStore({
  reducer: {
    auth: authReducer,
    employees: employeeReducer,

  },
})
