import axios from "axios";
import { useQuery } from "@tanstack/react-query";

const fetchingPost = async (id) => {
  try {
    const { data } = await axios.get(
      `https://test.blockfuselabs.com/api/posts/${id}`
    );

    // console.log(data);
    return data;
  } catch (err) {
    if (axios.isAxiosError(err)) {
      const msg = err.response?.data?.message ?? err.message;
      throw new Error(msg);
    }
    throw err;
  }
};

function usePost(id) {
  return useQuery({
    queryKey: ["single-Post", id],
    queryFn: () => fetchingPost(id),
    staleTime: 60 * 1000,
    retry: (failureCount, err) =>
      failureCount < 3 && err.message !== "Not Found",
  });
}

export default usePost;
