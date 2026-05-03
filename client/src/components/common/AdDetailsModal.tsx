import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import moment from "moment";
import { RxCross2 } from "react-icons/rx";
import { FaRegHeart } from "react-icons/fa";
import { IoShareOutline } from "react-icons/io5";
import {
  FaChevronLeft,
  FaChevronRight,
  FaWindowMaximize,
} from "react-icons/fa";
import { GrZoomIn } from "react-icons/gr";
import Link from "next/link";
import { useAppSelector } from "@/lib/hooks";
import AxiosHelper from "@/helper/AxiosHelper";
import { useRouter } from "next/navigation";


interface AdDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  ad: any;
  handalLike:any;
  like:boolean
}

const AdDetailsModal: React.FC<AdDetailsModalProps> = ({
  isOpen,
  onClose,
  ad,
  handalLike,
  like
}) => {
  const [isAnimating, setIsAnimating] = useState(false);
  const [shouldRender, setShouldRender] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const imageRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const { user, isLogin } = useAppSelector((store) => store?.user);

  useEffect(() => {
    if (isOpen) {
      setShouldRender(true);
      setIsAnimating(true);
      document.body.style.overflow = "hidden";
    } else {
      setIsAnimating(false);
      document.body.style.overflow = "unset";
      const timer = setTimeout(() => setShouldRender(false), 500);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const router=useRouter();
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!imageRef.current || !isZoomed) return;
    const { left, top, width, height } =
      imageRef.current.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setMousePosition({ x, y });
  };

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const target = e.target as HTMLDivElement;
    const progress =
      (target.scrollTop / (target.scrollHeight - target.clientHeight)) * 100;
    setScrollProgress(progress);
  };

  const nextImage = () => {
    setActiveImageIndex((prev) => (prev + 1) % ad.image.length);
  };

  const prevImage = () => {
    setActiveImageIndex(
      (prev) => (prev - 1 + ad.image.length) % ad.image.length
    );
  };
   const [ip, setIp] = useState("");
  
    useEffect(() => {
      const fetchIP = async () => {
        try {
          const res = await fetch("https://api64.ipify.org?format=json");
          const data = await res.json();
          setIp(data.ip);
        } catch (error) {
          console.error("Error fetching IP address:", error);
        }
      };
  
      fetchIP();
    }, [ip]);
  useEffect(() => {
    if (!isOpen) return; // ✅ Only run when modal opens
  
    console.log("isLogin state:", isLogin);
    console.log("Current IP:", ip);
  
    const sendViewCount = async () => {
      if (!isLogin) {
        console.log("Redirecting to login... (isLogin is false)");
        return router.push("/login");
      }
  
      if (!ip || !ad?._id || !user?._id) {
        console.log("Skipping API call due to missing data:", { ip, ad, user });
        return;
      }
  
      try {
        const { data } = await AxiosHelper.postData(`viewCount/`, {
          referenceId: ad?._id,
          type: "advertisement",
          ipAddress: ip,
          userId: user?._id,
        });
  
        console.log("View count response:", data);
      } catch (error) {
        console.error("Error updating view count:", error);
      }
    };
  
    sendViewCount(); // ✅ Call once when modal opens
  }, [isOpen]); // ✅ Only runs when `isOpen` changes
  
  if (!shouldRender) return null;

  return createPortal(
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center perspective-1000
        ${
          isAnimating
            ? "animate-modal-backdrop-in"
            : "animate-modal-backdrop-out"
        }`}
    >
      {/* Backdrop with advanced blur and parallax effect */}
      <div
        className={`absolute inset-0 bg-gradient-to-br from-black/80 via-black/50 to-black/70
          backdrop-blur-md  duration-500
          ${
            isAnimating
              ? "opacity-100 backdrop-blur-md scale-100"
              : "opacity-0 backdrop-blur-none scale-95"
          }`}
        onClick={onClose}
      />

      {/* Modal Content */}
      <div
        className={`relative w-full max-w-5xl max-h-[90vh] bg-white rounded-2xl shadow-2xl m-4 
          overflow-hidden ${
            isAnimating ? "animate-modal-door-open" : "animate-modal-door-close"
          }
          origin-top transform-gpu`}
      >
        {/* Progress Bar */}
        {/* <div className="absolute top-0 left-0 w-full h-1 bg-gray-100">
          <div
            className="h-full bg-gradient-to-r from-blue-500 to-purple-500  duration-300"
            style={{ width: `${scrollProgress}%` }}
          />
        </div> */}

        {/* Floating Action Buttons */}
        <div className="absolute top-4 right-4 z-20 flex gap-2">
          <button
            onClick={() => {handalLike(); setIsLiked(!isLiked)}}
            className="p-3 bg-white/90 backdrop-blur-sm rounded-full shadow-lg 
              hover:bg-white  duration-300 group"
          >
            <FaRegHeart
              size={20}
              className={`transform  duration-300 
                ${
                  like
                    ? "fill-red-500 text-red-500 scale-110"
                    : "text-gray-600"
                } 
                group-hover:scale-110 group-hover:rotate-12`}
            />
          </button>
          <Link href={`/ads/${ad._id}`}
            className="p-3 bg-white/90 backdrop-blur-sm rounded-full shadow-lg 
            hover:bg-white  duration-300 group"
          >
            <IoShareOutline
              size={20}
              className="text-gray-600 group-hover:scale-110 group-hover:-rotate-12 
                 duration-300"
            />
          </Link>
          <button
            onClick={onClose}
            className="p-3 bg-white/90 backdrop-blur-sm rounded-full shadow-lg 
              hover:bg-white  duration-300 group"
          >
            <RxCross2
              size={20}
              className="text-gray-600 group-hover:rotate-90  duration-300"
            />
          </button>
        </div>

        <div className="flex flex-col md:flex-row h-[90vh]">
          {/* Image Gallery Section */}
          <div className="w-full md:w-1/2 h-full bg-gradient-to-br from-gray-50 to-white p-4">
            <div
              ref={imageRef}
              className="relative h-[50vh] md:h-[70vh] rounded-xl overflow-hidden shadow-lg group"
              onMouseMove={handleMouseMove}
              onMouseLeave={() => setIsZoomed(false)}
            >
              <img
                src={ad.image[activeImageIndex]}
                alt={`Advertisement ${activeImageIndex + 1}`}
                className={`w-full h-full object-cover  duration-500
                  ${isZoomed ? "scale-150" : "scale-100 hover:scale-105"}
                  ${isZoomed ? "cursor-zoom-out" : "cursor-zoom-in"}`}
                style={
                  isZoomed
                    ? {
                        transformOrigin: `${mousePosition.x}% ${mousePosition.y}%`,
                      }
                    : undefined
                }
                onClick={() => setIsZoomed(!isZoomed)}
              />

              {/* Image Navigation */}
              <div className="absolute inset-0 flex items-center justify-between p-4 transition-opacity duration-300">
                {ad.image.length > 1 && (
                  <button
                    onClick={prevImage}
                    className="p-2 bg-white/80 rounded-full shadow-lg hover:bg-white 
                     duration-300 transform hover:-translate-x-1"
                  >
                    <FaChevronLeft size={24} className="text-gray-700" />
                  </button>
                )}
                {ad.image.length > 1 && (
                  <button
                    onClick={nextImage}
                    className="p-2 bg-white/80 rounded-full shadow-lg hover:bg-white 
                     duration-300 transform hover:translate-x-1"
                  >
                    <FaChevronRight size={24} className="text-gray-700" />
                  </button>
                )}
              </div>

              {/* Zoom Controls */}
              <div
                className="absolute bottom-4 right-4 
                transition-opacity duration-300"
              >
                <button
                  onClick={() => setIsZoomed(!isZoomed)}
                  className="p-2 bg-white/80 rounded-full shadow-lg hover:bg-white 
                     duration-300"
                >
                  {isZoomed ? (
                    <FaWindowMaximize size={20} />
                  ) : (
                    <GrZoomIn size={20} />
                  )}
                </button>
              </div>

              {/* Image Counter */}
              {ad.image.length > 1 && (
                <div
                  className="absolute bottom-4 left-4 px-3 py-1 bg-white/80 rounded-full 
                shadow-lg backdrop-blur-sm 
                transition-opacity duration-300"
                >
                  <span className="text-sm font-medium text-theme">
                    {activeImageIndex + 1} / {ad.image.length}
                  </span>
                </div>
              )}
            </div>

            {/* Enhanced Thumbnails */}
            <div
              className="flex gap-2 mt-4 overflow-x-auto pb-2 scrollbar-thin 
              scrollbar-thumb-gray-300 scrollbar-track-transparent"
            >
              {ad.image.map((img: string, index: number) => (
                <button
                  key={index}
                  onClick={() => setActiveImageIndex(index)}
                  className={`relative flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden 
                    ${
                      activeImageIndex === index
                        ? "ring-2 ring-theme-orange scale-105"
                        : "opacity-70"
                    }
                    transform  duration-300 hover:opacity-100 hover:scale-105
                    ${
                      activeImageIndex === index
                        ? "shadow-lg"
                        : "hover:shadow-md"
                    }`}
                >
                  <img
                    src={img}
                    alt={`Thumbnail ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                  <div
                    className={`absolute inset-0 bg-black/10 transition-opacity duration-300
                    ${
                      activeImageIndex === index ? "opacity-0" : "opacity-100"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Details Section */}
          <div
            className="w-full md:w-1/2 p-6 overflow-y-auto"
            onScroll={handleScroll}
          >
            <div className="space-y-6">
              {/* Title and Date */}
              <div className="space-y-2">
                <h2
                  className="text-2xl font-bold text-theme transform  
                  duration-300 hover:translate-x-2"
                >
                  {ad.title || ad.label}
                </h2>
                <p className="text-sub-theme flex items-center gap-2">
                  <span className="inline-block w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  Posted {moment(ad.createdAt).fromNow()}
                </p>
              </div>

              {/* Price Card */}
              <div
                className="bg-gradient-to-r from-orange-50 via-orange-100/50 to-orange-50 
                p-6 rounded-xl transform  duration-500 hover:shadow-xl 
                hover:-translate-y-1 group"
              >
                <div className="flex items-end gap-2">
                  <h3
                    className="text-3xl font-bold  
                     text-theme-orange"
                  >
                    {ad.pricing === "range"
                      ? `$${ad.minPrice} - $${ad.maxPrice}`
                      : `$${ad.price}`}
                  </h3>
                  <span className="text-sm text-sub-theme mb-1">
                    {ad.price_type === 1
                      ? "(Fixed)"
                      : ad.price_type === 2
                      ? "(Percentage)"
                      : ""}
                  </span>
                </div>
                <div className="mt-2 flex items-center gap-2">
                  <span
                    className="px-3 py-1 text-sm bg-gradient-to-r from-orange-100 to-pink-100 
                    text-orange-700 rounded-full"
                  >
                    Best Deal
                  </span>
                </div>
              </div>

              {/* Location */}
              <div
                className="flex items-center gap-3 p-4 bg-gradient-to-r from-gray-50 to-white 
                rounded-xl transform  duration-300 hover:shadow-lg hover:scale-[1.02]"
              >
                <div className="p-3 bg-white rounded-full shadow-sm">
                  <svg
                    className="w-6 h-6"
                    viewBox="0 0 19 22"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M2.77489 3.42302C4.55152 1.73395 6.96116 0.785034 9.47371 0.785034C11.9863 0.785034 14.3959 1.73395 16.1725 3.42302C17.9492 5.1121 18.9473 7.40298 18.9473 9.79169C18.9473 12.1804 17.9492 14.4713 16.1725 16.1604L14.8811 17.3747C13.9294 18.2622 12.6942 19.4042 11.1753 20.8006C10.7188 21.2202 10.1087 21.4548 9.47371 21.4548C8.83872 21.4548 8.22857 21.2202 7.77208 20.8006L3.97386 17.2878C3.49587 16.8424 3.09621 16.4665 2.77489 16.1604C1.89514 15.324 1.19729 14.3312 0.721172 13.2384C0.245055 12.1457 0 10.9745 0 9.79169C0 8.60891 0.245055 7.43771 0.721172 6.34497C1.19729 5.25223 1.89514 4.25935 2.77489 3.42302ZM15.0182 4.51946C14.2899 3.82717 13.4254 3.27803 12.4739 2.90339C11.5224 2.52875 10.5026 2.33595 9.47278 2.336C8.44293 2.33605 7.42317 2.52894 6.47173 2.90367C5.52029 3.2784 4.6558 3.82762 3.92762 4.51998C3.19944 5.21234 2.62183 6.03428 2.22777 6.93886C1.83371 7.84344 1.63092 8.81296 1.63097 9.79206C1.63102 10.7712 1.83391 11.7407 2.22807 12.6452C2.62222 13.5497 3.19992 14.3716 3.92817 15.0639L5.54711 16.5824C6.43782 17.4106 7.55774 18.445 8.90686 19.6855C9.05899 19.8252 9.26222 19.9033 9.47371 19.9033C9.6852 19.9033 9.88843 19.8252 10.0406 19.6855L13.7343 16.2721C14.2457 15.7956 14.6736 15.3928 15.0182 15.0639C16.4886 13.6659 17.3147 11.7698 17.3147 9.79273C17.3147 7.81566 16.4886 5.91956 15.0182 4.52153M9.47371 6.97197C9.90263 6.97197 10.3274 7.05229 10.7236 7.20834C11.1199 7.3644 11.48 7.59312 11.7832 7.88147C12.0865 8.16981 12.3271 8.51213 12.4913 8.88887C12.6554 9.26561 12.7399 9.6694 12.7399 10.0772C12.7399 10.485 12.6554 10.8887 12.4913 11.2655C12.3271 11.6422 12.0865 11.9845 11.7832 12.2729C11.48 12.5612 11.1199 12.79 10.7236 12.946C10.3274 13.1021 9.90263 13.1824 9.47371 13.1824C8.61793 13.1675 7.80248 12.8339 7.2028 12.2533C6.60312 11.6727 6.26714 10.8914 6.26714 10.0777C6.26714 9.26396 6.60312 8.48274 7.2028 7.90211C7.80248 7.32149 8.61793 6.98786 9.47371 6.97301M9.47371 8.52458C9.0403 8.52458 8.62464 8.68826 8.31817 8.97963C8.0117 9.27099 7.83953 9.66616 7.83953 10.0782C7.83953 10.4903 8.0117 10.8854 8.31817 11.1768C8.62464 11.4682 9.0403 11.6319 9.47371 11.6319C9.89968 11.6214 10.3045 11.4532 10.6019 11.1631C10.8993 10.8729 11.0657 10.4838 11.0657 10.0787C11.0657 9.67362 10.8993 9.28454 10.6019 8.99441C10.3045 8.70428 9.89968 8.53606 9.47371 8.52561"
                      fill="#FF8267"
                    />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-theme">Location</h4>
                  <p className="text-sub-theme">
                    {[ad.city?.name, ad.state?.name, ad.country?.name]
                      .filter(Boolean)
                      .join(", ")}
                  </p>
                </div>
              </div>

              {/* Tags */}
              <div className="space-y-2">
                <h4 className="font-semibold text-theme">Tags</h4>
                <div className="flex flex-wrap gap-2">
                  {Array.isArray(ad.advertisement_tag) &&
                    ad.advertisement_tag.map((tag: any, index: number) => (
                      <span
                        key={index}
                        className="px-4 py-2 text-sm font-medium text-sub-theme 
                          bg-gradient-to-r from-gray-200 to-gray-100
                          rounded-full transform  duration-300 
                          hover:scale-105 hover:shadow-md hover:from-gray-300 
                          hover:to-gray-100 cursor-default group"
                      >
                        {tag.name}
                        <span
                          className="inline-block ml-1 opacity-0 group-hover:opacity-100 
                          transition-opacity duration-300"
                        >
                          •
                        </span>
                      </span>
                    ))}
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4">
                <div
                  className="p-4 bg-gradient-to-br from-blue-50 to-white rounded-xl
                  transform  duration-300 hover:shadow-lg hover:-translate-y-1
                  group"
                >
                  <p className="text-sm text-theme">Views</p>
                  <p
                    className="text-2xl font-bold text-theme-orange group-hover:scale-105 
                    transition-transform duration-300"
                  >
                    {ad.views}
                  </p>
                </div>
                <div
                  className="p-4 bg-gradient-to-br from-purple-50 to-white rounded-xl
                  transform  duration-300 hover:shadow-lg hover:-translate-y-1
                  group"
                >
                  <p className="text-sm text-theme">Category</p>
                  <p
                    className="text-2xl font-bold text-theme-orange group-hover:scale-105 
                    transition-transform duration-300"
                  >
                    {ad.ad_label?.name || "N/A"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default AdDetailsModal;
