import React from "react";
import Skeleton from "react-loading-skeleton";

const LoadingPlaceholder = () => {
  return (
    <div className="ad-card">
      <Skeleton height={200} width="100%" />
      <div className="mt-4">
        <Skeleton height={20} width="80%" />
      </div>
      <div className="mt-2">
        <Skeleton height={16} width="60%" />
      </div>
    </div>
  );
};

export default LoadingPlaceholder;
