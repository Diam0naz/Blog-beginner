import axios from "axios";
import { useQuery } from "@tanstack/react-query";

const fetchingCategory = async (pageNumber) => {
  try {
    const { data } = await axios.get(
      `https://test.blockfuselabs.com/api/categories?page=${pageNumber}`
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

function useCategories(pageNumber) {
  return useQuery({
    queryKey: ["all-Caategories", pageNumber],
    queryFn: () => fetchingCategory(pageNumber),
    staleTime: 60 * 1000,
    retry: (failureCount, err) =>
      failureCount < 3 && err.message !== "Not Found",
  });
}

export default useCategories;
