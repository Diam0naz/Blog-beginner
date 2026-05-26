import { useMutation } from "@tanstack/react-query";
import { useAuth } from "../context/authContext";


import axios from "axios";
import { Link, Navigate, useNavigate } from "react-router-dom";

const searchUser = async (data) => {
  try {
    const response = await axios.post(
      "https://test.blockfuselabs.com/api/login",
      JSON.stringify(data),
      {
        headers: {
          accept: "*/*",
          "Content-Type": "application/json",
        },
        timeout: 5000,
      }
    );
    return response.data;
  } catch (error) {
    if (axios.isCancel(error)) {
      console.error("Request timed out", error.message);
      throw new Error("Login Failed: Reequest timed out. Please try again");
    } else if (error.code === "ECONNABORTED") {
      // This is the specific error code for Axios timeouts
      console.error("Request timed out (ECONNABORTED):", error.message);
      throw new Error(
        "Login failed: Request took too long to respond. Please check your network or try again."
      );
    } else if (error.response) {
      console.log("Server responded with error:", error.response.data);
      console.log("Status code:", error.response.status);

      console.log("Headers:", error.response.headers);
      throw new Error(
        error.response.data.message || "Login failed due to server error."
      );
    } else if (error.request) {
      console.log(error.request);
      throw new Error(
        "Login failed: No response from server. Check your network connection."
      );
    } else {
      console.log("Error", error.meessage);
      throw new Error("Login Failed: An unexpected error occoured.");
    }
  }
};

const uselogin = () => {
  const navigate = useNavigate();
  const { signIn } = useAuth();
  return useMutation({
    mutationKey: ["login"],
    retry: 1,
    mutationFn: searchUser,
    onSuccess: (data) => {
      if (data?.token && data?.user) {
        signIn(data.user);
        localStorage.setItem("token", data.token);
        console.log("Login Successful", data);
        alert("Login successful!");
        navigate("/home");
      } else {
        console.log(
          "Login successful, but token or user data missing in response."
        );
      }
    },
    onError: (error) => {
      console.error("Login failed:", error.message);
    },
  });
};

export default uselogin;

// Structure of user
// {
//     "name": "Jon Stewart Doe",
//     "userName": "test@example.us",
//     "email": "goJedran@gmail2.com",
//     "phone": "16019521325",
//     "password": "M0ns@77737",
//     "team_name": "Titans"
// }
