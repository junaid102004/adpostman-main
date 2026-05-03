import { useState, useEffect } from "react";
import ReactPlayer from "react-player";

interface VideoPlayerProps {
  videoUrl: string;
  thumbnail: string;
  autoPlayDelay?: number;
  width?: string; // Allow width as a prop
  height?: string; // Allow height as a prop
  borderRadius?: string; // Allow border radius as a prop
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({
  videoUrl,
  thumbnail,
  autoPlayDelay = 3000,
  width = "100%", // Default width
  height = "400px", // Default height
  borderRadius = "24px", // Default border radius
}) => {
  const [isVideoPlaying, setIsVideoPlaying] = useState<boolean>(false);

  useEffect(() => {
    if (isVideoPlaying) {
      const timer = setTimeout(() => {
        setIsVideoPlaying(true);
      }, autoPlayDelay);
      return () => clearTimeout(timer);
    }
  }, [isVideoPlaying, autoPlayDelay]);

  const handleClick = () => {
    setIsVideoPlaying(true);
  };

  return (
    <div style={{ position: "relative", height, width }}>
      {!isVideoPlaying ? (
        <div style={{ position: "relative" }}>
          <img
            src={thumbnail}
            alt="Play Video"
            onClick={handleClick}
            className={`w-[${width}]`}
            style={{
              cursor: "pointer",
              height: height, // Use 100% of the container's height
              borderRadius,
              objectFit: "cover",
            }}
          />
          <div
            onClick={handleClick}
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: "80px",
              height: "80px",
              backgroundColor: "rgba(0, 0, 0, 0.5)",
              borderRadius: "50%",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              cursor: "pointer",
            }}
          >
            <span
              style={{
                borderStyle: "solid",
                borderWidth: "15px 0 15px 30px",
                borderColor: "transparent transparent transparent white",
                display: "inline-block",
                marginLeft: "10px",
              }}
            ></span>
          </div>
        </div>
      ) : (
        <ReactPlayer
          url={videoUrl}
          playing
          controls
          width="100%" // Player takes full width
          height={height} // Use the provided height
          style={{ borderRadius, overflow: "hidden" }}
        />
      )}
    </div>
  );
};

export default VideoPlayer;
