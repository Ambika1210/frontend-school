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
    console.error(
      "Error during registration:",
      error.response?.data || error.message
    );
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
export const deleteTeacher = async (id) => {
  try {
    const res = await callApi({
      endpoint: `/api/v1/delete/${id}/teacher`,
      method: "DELETE",
    });
    // Accept any 200 as success, regardless of 'success' field
    if (res.status === 200) {
      return res.data;
    } else {
      throw new Error(res?.data?.message || "Teacher deletion failed");
    }
  } catch (error) {
    console.error("Error deleting teacher:", error);
    throw error;
  }
};

export const getAllStudent = async () => {
  try {
    const res = await callApi({
      endpoint: "/api/v1/get-student",
      method: "GET",
    });

    if (res.status === 200) {
      return res.data;
    } else {
      throw new Error(res?.data?.message || "Failed to get students");
    }
  } catch (error) {
    console.error("Error fetching students:", error);
    throw error;
  }
};

export const createStudent = async (studentData) => {
  try {
    const res = await callApi({
      endpoint: "/api/v1/create-student",
      method: "POST",
      body: studentData,
    });

    if (res.status === 201) {
      return res.data;
    } else {
      throw new Error(res?.data?.message || "Failed to get students");
    }
  } catch (error) {
    console.error("Error creating students:", error);
    throw error;
  }
};

export const updateStudent = async (id, studentData) => {
  try {
    const res = await callApi({
      endpoint: `/api/v1/update/${id}/student`,
      method: "PATCH",
      body: studentData,
    });

    if (res.status === 200) {
      return res.data;
    } else {
      throw new Error(res?.data?.message || "Failed to update students");
    }
  } catch (error) {
    console.error("Error updating students:", error);
    throw error;
  }
};


export const deleteStudent = async (id) => {
  try {
    const res = await callApi({
    endpoint: `/api/v1/delete/${id}/student`,
      method: "DELETE",
    });

    if (res.status === 200) {
      return res.data;
    } else {
      throw new Error(res?.data?.message || "Failed to delete students");
    }
  } catch (error) {
    console.error("Error deleting students:", error);
    throw error;
  }
};
