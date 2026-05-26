import axios from "axios";
import { useQuery } from "@tanstack/react-query";

const fetchingPosts = async () => {
  try {
    const { data } = await axios.get("https://test.blockfuselabs.com/api/posts?");
    return data;
  } catch (err) {
    if (axios.isAxiosError(err)) {
      const msg = err.response?.data?.message ?? err.message;
      throw new Error(msg);
    }
    throw err;
  }
};

function useCategoryPosts(categoryName) {
  return useQuery({
    queryKey: ["All-Post", categoryName],
    queryFn: fetchingPosts,
    staleTime: 60 * 1000,
    retry: (failureCount, err) =>
      failureCount < 3 && err.message !== "Not Found",
    select: (data) => {
      return data.filter(
        (post) =>
          post.category?.name?.toLowerCase() === categoryName?.toLowerCase()
      );
    },
  });
}

export default useCategoryPosts;
