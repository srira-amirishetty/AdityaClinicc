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


export const postCustomFieldtoPatients = createAsyncThunk(
  "patients/postCustomField",
  async ({ patientId, fieldName, fieldValue, primary, secondary, tertiary,treatment }, { rejectWithValue }) => {
    console.log("Posting custom field:", { patientId, fieldName, fieldValue });
    try {
      const res = await axios.post(`${END_POINT}/customer/custom/${patientId}`, {
        fieldName,
        fieldValue,
        primary,
        secondary,
        tertiary,
        treatment
      }, {
        headers: {
          Authorization: getJwtToken()
        }
      });
      return res.data;
    } catch (error) {
      if (error.response?.status === 404) {
        return []; // ✅ No items, return empty array instead of rejecting
      }
      return rejectWithValue(error.response?.data || "Something went wrong");
    }
  }
);
