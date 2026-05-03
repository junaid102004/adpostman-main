import { createSlice } from '@reduxjs/toolkit'
// import { Logo, FavIcon, LogoFooter } from '../../assets/images';

const initialState = {
    settings: {
        favicon: "",
        logo: "",
        application_name: "",
        copyright: "",
        address: "",
        email: "",
        phone: "0",
        helpline_numbers: "",
        facebook: "",
        twitter: "",
        linkdin: "",
        instagram: "",
        youtube: "",
        base_path: "",
        currency_symbol: {},
        price_type: {},
        units: {},
    }
}

export const themeSlice = createSlice({
    name: 'theme',
    initialState,
    reducers: {
        updateSettings: (state, action) => { state.settings = action.payload },
    },
})

// Action creators are generated for each case reducer function
export const { updateSettings } = themeSlice.actions

export default themeSlice.reducer