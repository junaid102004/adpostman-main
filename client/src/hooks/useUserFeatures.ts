// frontend/hooks/useUserFeatures.js
import AxiosHelper from '@/helper/AxiosHelper';
import { useState, useEffect, useCallback } from 'react';
import { toast } from 'react-toastify'; // Notification ke liye

// Default features agar backend se data na aaye
const DEFAULT_FEATURES = {
  description_words_limit: { value: 100 },
  tag_limit: { value: 3 },
  image_upload_limit: { value: 5 },
  attachment: { value: 0 },
  video_url: { value: 0 },
};

const useUserFeatures = () => {
  const [features, setFeatures] = useState(DEFAULT_FEATURES);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);
  const MAX_RETRIES = 3; // Max retry attempts
  const RETRY_DELAY = 2000; // 2 seconds delay

  const fetchFeatures = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const { data } = await AxiosHelper.getData('user-features'); // Backend API endpoint

      if (!data) {
        throw new Error('No response data received from server');
      }

      if (!data.status) {
        throw new Error(data.message || 'Failed to fetch user features');
      }

      if (!data.data || typeof data.data !== 'object') {
        throw new Error('Invalid features data format');
      }

      // Backend se aaye features ko default ke saath merge karna
      setFeatures({
        ...DEFAULT_FEATURES,
        ...data.data,
      });
      setRetryCount(0);
    } catch (err:any) {
      const errorMessage = err.message || 'Unknown error occurred';
      setError(errorMessage);
      console.error('Error fetching user features:', err);

      if (retryCount < MAX_RETRIES) {
        setTimeout(() => {
          setRetryCount((prev) => prev + 1);
          toast.info(`Retrying to fetch features... Attempt ${retryCount + 1}/${MAX_RETRIES}`);
        }, RETRY_DELAY);
      } else {
        toast.error(`Failed to fetch features after ${MAX_RETRIES} attempts: ${errorMessage}`);
        setFeatures(DEFAULT_FEATURES); // Fallback to default
      }
    } finally {
      setLoading(false);
    }
  }, [retryCount]);

  useEffect(() => {
    fetchFeatures();
  }, [fetchFeatures]);

  const refetch = useCallback(() => {
    setRetryCount(0);
    fetchFeatures();
  }, [fetchFeatures]);

  return { features, loading, error, refetch };
};

export default useUserFeatures;