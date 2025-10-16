import { callApi } from "./apiService";

export const createUser = async (userData) => {
  try {
    const res = await callApi({
      endpoint: "/api/v1/signin",
      method: "POST",
      body: userData,
    });

    if (res?.data?.success) {
      if (res.data.token) {
        localStorage.setItem("authToken", res.data.token);
      }
      return res.data;
    } else {
      throw new Error(res?.data?.message || "Registration failed");
    }
  } catch (error) {
    console.error("Error during registration:", error.response?.data || error.message);
    throw error;
  }
};

export const loginUser = async (credentials) => {
  try {
    const res = await callApi({
      endpoint: "/api/v1/login",
      method: "POST",
      body: credentials,
    });

    if (res?.data?.success) {
      if (res.data.token) {
        localStorage.setItem("authToken", res.data.token);
      }
      return res.data;
    } else {
      throw new Error(res?.data?.message || "Login failed");
    }
  } catch (error) {
    console.error("Error during login:", error.response?.data || error.message);
    throw error;
  }
};

export const logoutUser = () => {
  localStorage.removeItem("authToken");
};
export const createTeacher = async (teacherData) => {
  try {
    const res = await callApi({
      endpoint: "/api/v1/create-teacher",
      method: "POST",
      body: teacherData,
    });

    if (res?.data?.success) {
      return res.data;
    } else {
      throw new Error(res?.data?.message || "Teacher creation failed");
    }
  } catch (error) {
    console.error("Error creating teacher:", error);
    throw error;
  }
};


export const getAllTeachers = async () => {
  try {
    const res = await callApi({
      endpoint: "/api/v1/get-teacher",
      method: "GET",
    });

    if (res?.data?.data) {
      return res.data.data;
    } else {
      throw new Error(res?.data?.message || "Failed to fetch teachers");
    }
  } catch (error) {
    console.error("Error fetching teachers:", error);
    throw error;
  }
};
export const updateTeacher = async (id, teacherData) => {
  try {
    const res = await callApi({
      endpoint: `/api/v1/update/${id}/teacher`,
      method: "PUT",
      body: teacherData,
    });

    if (res?.data?.success) {
      return res.data;
    } else {
      throw new Error(res?.data?.message || "Teacher update failed");
    }
  } catch (error) {
    console.error("Error updating teacher:", error);
    throw error;
  }
};


