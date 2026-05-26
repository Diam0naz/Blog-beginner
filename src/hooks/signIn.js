import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const registerUser = async (info) => {
  try {
    const response = await axios.post(
      "https://test.blockfuselabs.com/api/register",
      JSON.stringify(info),
      {
        headers: {
          accept: "*/*",
          "Content-Type": "application/json",
        },
      }
    );
    return response.data;
  } catch (error) {
    if (axios.isCancel(error)) {
      console.error("Request timed out", error.message);
      throw new Error("SignUp Failed: Request timed out. Please try again");
    } else if (error.response) {
      console.log(error.response.data.errors.email[0]);
      console.log(error.response.status);
      throw new Error(
        error.response?.data?.errors?.email[0] || error.response?.data?.message
      );
    } else if (error.request) {
      console.log(error.request);
      throw new Error(
        // error.request
        "Signup failed: No response from server. Check your network connection."
      );
    } else {
      console.log("Error", error.meessage);
      throw new Error("Signup Failed: An unexpected error occoured.");
    }
  }
};

const useRegister = () => {
  const navigate = useNavigate();
  return useMutation({
    mutationKey: ["registerUser"],
    mutationFn: registerUser,
    retry: (failureCount, error) =>
      error.code !== "ECONNABORTED" && failureCount < 1,
    onSuccess: (data) => {
      console.log("Registration success:", data);
      alert("Cogratulations! You have been Registered SUccessfully!");
      navigate("/login");
    },
    onError: (error) => {
      alert("Sorry an Error occured. Please try again later");
      console.error("Registration failed:", error.message);
    },
  });
};

export default useRegister;

//  else if (error.code === "ECONNABORTED") {
//       // This is the specific error code for Axios timeouts
//       console.error("Request timed out (ECONNABORTED):", error.message);
//       throw new Error(
//         "Login failed: Request took too long to respond. Please check your network or try again."
//       );
//     }
