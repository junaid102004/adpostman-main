import { getUserFriendlyErrorMessage } from "@/constant/common";
import AxiosHelper from "@/helper/AxiosHelper";
import { useState, useCallback, useEffect, useRef, useMemo } from "react";

export interface FetchResult<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
  isActive: boolean;
  refetch: () => Promise<void>
}

const useFetchApiData = <T>({
  pageAPI,
  url,
  params,
  type,
  enabled = true,
}: {
  pageAPI?: any;
  url?: string;
  params?: any;
  type?: string;
  enabled?: boolean;
}): FetchResult<T> => {
  const [fetchResult, setFetchResult] = useState<FetchResult<T>>({
    data: null,
    loading: enabled ? true : false,
    error: null,
    isActive: true,
    refetch: async () => {}
  });

  const isMounted = useRef(true);

  // Memoize the API call parameters to avoid unnecessary re-fetching
  const memoizedParams = useMemo(
    () => JSON.stringify({ pageAPI, url, params, type }),
    [pageAPI, url, params, type]
  );

  const fetchData = useCallback(async () => {
    setFetchResult((prev) => ({ ...prev, loading: true, error: null }));

    try {
      let response;
      if (pageAPI) {
        const { page, section } = pageAPI;
        response = await AxiosHelper.getData(`get-banner/${page}/${section}`);
      } else {
        if (!url) {
          throw new Error("URL is required");
        }
        response = await AxiosHelper.getData(url, params);
      }

      if (response.status === 200 && response.data?.status) {
        const responseData = response.data.data;
        const isActive = Array.isArray(responseData)
          ? responseData[0]?.status ?? false
          : responseData?.status ?? false;

        setFetchResult((prev) => ({
          ...prev,
          loading: false,
        }));

        // Only update state if there's a change in data
        setFetchResult((prev) => {
          if (JSON.stringify(prev.data) === JSON.stringify(responseData)) {
            return prev; // Prevent unnecessary re-renders if data is the same
          }
          return {
            data: responseData as T,
            loading: false,
            error: null,
            isActive,
            refetch: prev.refetch, // Ensure refetch is included
          };
        });
      } else {
        throw new Error(
          response.data?.message ||
            `Invalid API response for ${type}. Please try again.`
        );
      }
    } catch (err: unknown) {
      if (isMounted.current) {
        const errorMessage = getUserFriendlyErrorMessage(err);
        setFetchResult((prev) => ({
          ...prev,
          loading: false,
          error: errorMessage,
        }));
      }
    }
  }, [memoizedParams]);

  const refetch = useCallback(async () => {
    await fetchData();
  }, [fetchData]);

  useEffect(() => {
    isMounted.current = true;
    if (enabled) {
    fetchData();
  }

    return () => {
      isMounted.current = false;
    };
  }, [fetchData, enabled]);

  return {...fetchResult, refetch};
};

export default useFetchApiData;
