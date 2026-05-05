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


export const getFindYourQuestionById = createAsyncThunk(
    "findYourQuestion/getbyid",
  async (id, { rejectWithValue }) => {
    try {
      const res = await axios.get(
        `${END_POINT}/didNotFindYourQuestions/get/${id}`,{
            headers:{
                 Authorization: getJwtToken()
            }
        }
      );
      console.log(res.data);
      return res.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || "Something went wrong");
    }
  })


export const getAllFindYourQuestions = createAsyncThunk(
  "findYourQuestion/getAll",
  async ({ page = 1, limit = 10 }, { rejectWithValue }) => {
    try {
      const res = await axios.get(`${END_POINT}/didNotFindYourQuestions/getAll`, {
        headers: {
          Authorization: getJwtToken()
        },
        params: {
          page,
          limit
        }
      });
      console.log(res.data);
      return res.data;
    } catch (error) {
      if (error.response?.status === 404) {
        return []; // ✅ No items, return empty array instead of rejecting
      }
      return rejectWithValue(error.response?.data || "Something went wrong");
    }
  }
);


export const createFindYourQuestion = createAsyncThunk(
   "findYourQuestion/create",
  async (userData,  { rejectWithValue  })  => {
    try  {
      const res  = await axios.post(`${END_POINT}/didNotFindYourQuestions/create`, userData, {
      headers: {
        Authorization: getJwtToken()
      }
    });
      return res.data;
     } catch (error)  {
      return rejectWithValue(error.response?.data || "Something went wrong");
    }
  })


export const updateFindYourQuestionById = createAsyncThunk(
  "findYourQuestion/update",
  async (userData, { rejectWithValue }) => {
    try {
      console.log("updatetriggering", userData);
      const res = await axios.post(`${END_POINT}/didNotFindYourQuestions/update/${userData.id}`, userData, {
      headers: {
        Authorization: getJwtToken()
      }
    });
      return res.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || "Something went wrong");
    }
  }
);

export const deleteFindYourQuestion = createAsyncThunk(
  "findYourQuestion/delete",
  async (id, { rejectWithValue }) => {
    try {
      const res = await axios.delete(`${END_POINT}/didNotFindYourQuestions/delete/${id}`,{
        headers: {
          Authorization: getJwtToken()
        }
      });
      return res.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || "Something went wrong");
    }
  }
);