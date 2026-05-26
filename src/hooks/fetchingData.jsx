import axios from "axios";
import { useQuery } from "@tanstack/react-query";

const fetchingPosts = async () => {
  try {
    const { data } = await axios.get(
      "https://test.blockfuselabs.com/api/posts?_limit=5"
    );
    return data;
  } catch (err) {
    if (axios.isAxiosError(err)) {
      const msg = err.response?.data?.message ?? err.message;
      throw new Error(msg);
    }
    throw err;
  }
};

function usePosts() {
  return useQuery({
    queryKey: ["All-Post"],
    queryFn: fetchingPosts,
    staleTime: 60 * 1000,
    retry: (failureCount, err) =>
      failureCount < 3 && err.message !== "Not Found",
  });
}

export default usePosts;
