import { configureStore } from '@reduxjs/toolkit'
import themeSlice from './features/theme/themeSlice'
import userSlice from './features/user/userSlice'
import advertisementSlice from './features/advertisement/advertisementSlice'
import businessSlice from './features/business/businessSlice'
import constantDataSlice from "./features/constantData/constantDataSlice"

export const makeStore = () => {
    return configureStore({
        reducer: {
            theme: themeSlice,
            user: userSlice,
            advertise: advertisementSlice,
            business: businessSlice,
            constantData: constantDataSlice,
        },
    })
}

// Infer the type of makeStore
export type AppStore = ReturnType<typeof makeStore>

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<AppStore['getState']>
export type AppDispatch = AppStore['dispatch'];