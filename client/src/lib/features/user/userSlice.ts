'use client'
import { createSlice } from "@reduxjs/toolkit";
import { cookies } from "next/headers";
import Cookies from 'js-cookie';
import AxiosHelper from "@/helper/AxiosHelper";

const initialState = {
  isLogin: typeof window !== "undefined" && !!localStorage.getItem("token"),
  user: {
    userId: "",
    slug: "",
    name: "",
    email: "",
    mobile: "",
    whatsapp_number: "",
    address: "",
    about: "",
    website: "",
    facebook: "",
    instagram: "",
    zipCode: "",
    state_id: null,
    city_id: null,
    profile: "",
    state_name: null,
    city_name: null,
    _id:null,
    social_profile: {
      website:"",
      facebook: "",
      linkedin: "",
      instagram: "",
      youtube: "",
      X: "",
    },
  },
};

export const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    updateUser: (state, action) => {
      state.user = action.payload;
      state.isLogin = true;
    },
    logout: (state) => {
      state.user = initialState.user;
      state.isLogin = false;
      localStorage.removeItem("token");
      AxiosHelper.getData("logout")
    },
    login: (state) => {
      state.isLogin = true;
    },
  },
});

// Action creators are generated for each case reducer function
export const { logout, updateUser, login } = userSlice.actions;

export default userSlice.reducer;
