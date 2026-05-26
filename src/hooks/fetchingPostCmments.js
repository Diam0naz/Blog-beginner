import { useQuery } from "@tanstack/react-query";
import axios from "axios";

async function fetchPostComments(id) {
  try {
    const response = await axios.get(
      `https://test.blockfuselabs.com/api/posts/${id}/comments`
    );
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const msg = error.response?.data?.message ?? error.message;
      throw new Error(msg);
    }
    throw error;
  }
}

function usePostComments(postId) {
  return useQuery({
    queryKey: ["postcomments", postId],
    queryFn: () => fetchPostComments(postId),
  });
}

export default usePostComments;
