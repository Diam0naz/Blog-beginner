import { useQuery } from "@tanstack/react-query";
import axios from "axios";

async function userPosts() {
  try {
    const response = await axios.get(
      `https://test.blockfuselabs.com/api/user/posts`
    );
    return response;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const msg = error?.response?.data ?? error.message;
      throw new Error(msg);
    }
  }
}

function getUserPosts() {
  return useQuery({ queryKey: [`userposts`], queryFn: userPosts });
}

export default getUserPosts;
