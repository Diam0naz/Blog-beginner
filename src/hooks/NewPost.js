import axios from "axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "./axiosIntercept";

const sendingPost = async (post) => {
  console.log(post);

  const formData = new FormData();
  formData.append("title", post.title);
  formData.append("content", post.content);
  formData.append("category_id", post.category_id);
  formData.append("featured_image", post.featured_image);

  try {
    const response = await api.post(`/api/posts`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response;
  } catch (err) {
    if (axios.isAxiosError(err)) {
      const msg = err.response?.data?.message ?? err.message;
      throw new Error(msg);
    }
    throw err;
  }
};

function useMutationPost() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["sendUserPosts"],
    mutationFn: ({ post }) => sendingPost(post),
    retry: (failureCount, err) =>
      failureCount < 2 && err.message !== "Network error",
    onError: (error) => {
      console.error("UserPost sending failed:", error.message);
      if (error.response && error.response.data) {
        console.error("Server validation errors:", error.response?.data);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries("All-Post");
    },
  });
}

export default useMutationPost;
