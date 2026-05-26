// https://test.blockfuselabs.com/api/posts/2/comments

import axios from "axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "./axiosIntercept";

const sendingComments = async (id, comment) => {
  try {
    const response = await api.post(`/api/posts/${id}/comments`, comment);
    return response;
  } catch (err) {
    if (axios.isAxiosError(err)) {
      const msg = err.response?.data?.message ?? err.message;
      throw new Error(msg);
    }
    throw err;
  }
};

// const sendingComments = async (id, comment) => {
//   try {
//     const response = await api.post(
//       `https://test.blockfuselabs.com/api/posts/${id}/comments`,
//       JSON.stringify(comment)
//     );

//     return response;
//   } catch (err) {
//     if (axios.isAxiosError(err)) {
//       const msg = err.response?.data?.message ?? err.message;
//       throw new Error(msg);
//     }
//     throw err;
//   }
// };

function useMutationPostComment() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["sentComments"],
    mutationFn: ({ id, comment }) => sendingComments(id, comment),
    retry: (failureCount, err) =>
      failureCount < 3 && err.message !== "Network error",
    onError: (error) => {
      console.error("Comment Posting failed:", error.message);
    },
    onSuccess: () => {
      queryClient.invalidateQueries("postcomments");
    },
  });
}

export default useMutationPostComment;
