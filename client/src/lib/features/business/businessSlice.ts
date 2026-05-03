import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    business: {
        social_profile: {
            facebook: "",
            linkedin: "",
            instagram: "",
            youtube: "",
            x: ""
        },
        other: 0,
        category: "",
        _id: null,
        uniqueId:null,
        category_id: null,
        country_id: null,
        state_id: null,
        city_id: null,
        business_name: "",
        story: "",
        specialities: [""],
        business_label: null,
        time_in_business: null,
        year_ago: 0,
        hour_type: "alwas",
        gallery: [],
        name: "",
        email: "",
        website: "",
        phone: "",
        whatsapp: "",
        phone_code: "",
        address: "",
        zip: "",
        lat: "",
        long: "",
        status: 0,
        step: 1,
        deletedAt: null,
        business_tag: [],
        opening_hours: [],
        owner_id: null,
        id: null
    }
}

export const businessSlice = createSlice({
    name: 'business',
    initialState,
    reducers: {
        updateBusiness: (state, action) => { state.business = action.payload; },
        initialStateBusiness: (state) => {
            state.business = { ...initialState.business };
        },
    },
})

// Action creators are generated for each case reducer function
export const { updateBusiness, initialStateBusiness } = businessSlice.actions

export default businessSlice.reducer