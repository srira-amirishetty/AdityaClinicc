import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

let END_POINT

if (window.location.protocol === 'http:') {
    END_POINT = `http://localhost:5500`
}
else {
    END_POINT = `https://${window.location.host}/api`
}

// jwtToken
const getJwtToken = () => {
    const userData = JSON.parse(localStorage.getItem("clinic-application-jwt"));
    return "Bearer " + String(userData.token);
};


export const getAllDropDowns = createAsyncThunk(
  "dropdown/getAll",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axios.get(`${END_POINT}/dropdown/`, {
        headers: {
          Authorization: getJwtToken()
        }
      });
      // console.log(res.data);
      return res.data;
    } catch (error) {
      if (error.response?.status === 404) {
        return []; // ✅ No items, return empty array instead of rejecting
      }
      return rejectWithValue(error.response?.data || "Something went wrong");
    }
  }
);


export const createDropDown = createAsyncThunk(
   "dropdown/create",
  async (userData,  { rejectWithValue  })  => {
    try  {
      const res  = await axios.post(`${END_POINT}/dropdown/addVariables`, userData, {
      headers: {
        Authorization: getJwtToken()
      }
    });
      return res.data;
     } catch (error)  {
      return rejectWithValue(error.response?.data || "Something went wrong");
    }
  })


export const deleteDropDown = createAsyncThunk(
  "dropdown/delete",
  async (data, { rejectWithValue }) => {
    console.log("Received delete request:", data);
    try {
      const res = await axios.post(`${END_POINT}/dropdown/deleteVariables`, {
        headers: {
          Authorization: getJwtToken()
        },
        data
      });
      return res.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || "Something went wrong");
    }
  }
);