import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    ad: {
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
        uniqueId: null,
        category_id: null,
        country_id: null,
        state_id: null,
        city_id: null,
        title: "",
        description: "",
        pricing: "range",
        price_type: 1,
        currency: null,
        price_unit: null,
        price: 0,
        minPrice: 0,
        maxPrice: 0,
        ad_label: null,
        condition: null,
        hour_type: "alwas",
        image: [],
        name: "",
        email: "",
        website: "",
        phone: "",
        whatsapp: "",
        phone_code: null,
        address: "",
        zip: "",
        lat: "",
        long: "",
        status: 0,
        step: 1,
        advertisement_tag: [],
        opening_hours: [],
        owner_id: null,
        id: null
    }
};

export const advertisementSlice = createSlice({
    name: 'advertise',
    initialState,
    reducers: {
        updateAd: (state, action) => {
            state.ad = { ...state.ad, ...action.payload };
        },
        initialStateAd: (state) => {
            state.ad = { ...initialState.ad };
        },
    },
});

// Action creators are generated for each case reducer function
export const { updateAd, initialStateAd } = advertisementSlice.actions;

export default advertisementSlice.reducer;