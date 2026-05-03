import type React from "react";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import moment from "moment";
import useFetchApiData from "@/hooks/useFetchApiData";
import AdDetailsModal from "./AdDetailsModal";
import { useSelector } from "react-redux";
import { RootState } from "@/lib/store";
import { useAppSelector } from "@/lib/hooks";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import AxiosHelper from "@/helper/AxiosHelper";

interface FeatureAdCardProps {
  multipleAd?: boolean;
  adsList?: any;
}

const FeatureAdCard: React.FC<FeatureAdCardProps> = ({
  multipleAd = false,
  adsList,
}) => {
  const { user } = useAppSelector((store) => store?.user);
  const router = useRouter();
  const [adsData, setAdsData] = useState<any>([]);
  const {
    data: FeaturedAdsData,
    loading: FeaturedAdsLoading,
    error: FeaturedAdsError,
  } = useFetchApiData<any>({
    url: `advertisement-datatable/?limit=1`,
    params: { userId: user?._id },
    enabled: !multipleAd,
  });

  useEffect(() => {
    if (!multipleAd && FeaturedAdsData?.record) {
      setAdsData(
        Array.isArray(FeaturedAdsData.record)
          ? FeaturedAdsData.record
          : [FeaturedAdsData.record]
      );
    } else if (multipleAd && adsList) {
      setAdsData(Array.isArray(adsList) ? adsList : [adsList]);
    }
  }, [multipleAd, FeaturedAdsData, adsList]);

  if (!multipleAd && FeaturedAdsLoading) {
    return <p>Loading...</p>;
  }

  if (!multipleAd && FeaturedAdsError) {
    return <p>Failed to load ads. Please try again later.</p>;
  }

  return (
    <>
      {adsData.map((ad: any, index: number) => (
        <AdCard key={ad._id || index} ad={ad} router={router} />
      ))}
    </>
  );
};

const AdCard: React.FC<{ ad: any; router?: any }> = ({ ad, router }) => {
  const { isLogin, user } = useAppSelector((store) => store?.user);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [like, setLike] = useState<any>(ad?.isLiked);
  const [loading, setLoading] = useState(false);
  const [ip, setIp] = useState("");

  useEffect(() => {
    setLike(ad?.isLiked);
  }, [ad?.isLiked]);
  // useEffect(() => {
  //   console.log("liked",ad?.isLiked);
  // },[]);


  const handalLike = async () => {
    setLoading(true);
    try {
      if (!isLogin) {
        toast.error("First Login");
        setLoading(false);
        return router.push("login");
      }
      const { data } = await AxiosHelper.postData(
        `advertisementsocialAction/${ad?._id}`,
        { userId: user?._id }
      );
      if (data?.status) {
        setLoading(false);
        setLike(data?.data == 1 ? true : false);
      } else {
        setLoading(false);
      }
    } catch (error) {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-[10px]  mt-4 shadow-combined mx-auto w-full flex flex-col justify-between">
      <AdImage ad={ad} />
      <AdDetails ad={ad} />
      <AdFooter
        ad={ad}
        setIsModalOpen={setIsModalOpen}
        handalLike={handalLike}
        like={like}
        loading={loading}
      />
      <AdDetailsModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        handalLike={handalLike}
        like={like}
        ad={ad}
      />
    </div>
  );
};

const AdImage: React.FC<{ ad: any }> = ({ ad }) => (
  <Link
    href={`/ads/${ad?._id}`}
    className="block relative w-full h-[163px] rounded-t-[10px] overflow-hidden"
  >
    <Image
      src={ad?.image[0] || "/placeholder.svg"}
      fill
      objectFit="cover"
      alt={ad?.ad_label?.name}
    />
  </Link>
);

const AdDetails: React.FC<{ ad: any }> = ({ ad }) => (
  <div className="flex   flex-col items-start justify-between px-4 pt-2.5">
    <Link href={`/ads/${ad?._id}`}>
      <h4 className="font-figtree font-extrabold h-[50px] line-clamp-2 overflow-hidden text-ellipsis text-theme text-sm lg:text-base xl:text-[16px] leading-[20px] tracking-[-1%]">
        {ad?.title || "Ad title not available"}
      </h4>
    </Link>
    <AdMetadata ad={ad} />
    <AdTags ad={ad} />
    <AdPrice ad={ad} />
  </div>
);

const AdMetadata: React.FC<{ ad: any }> = ({ ad }) => (
  <div className="flex flex-col w-full  gap-[7px] mt-[8px] ">
    <MetadataItem
      icon={
        <svg viewBox="0 0 19 22" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M2.77489 3.42302C4.55152 1.73395 6.96116 0.785034 9.47371 0.785034C11.9863 0.785034 14.3959 1.73395 16.1725 3.42302C17.9492 5.1121 18.9473 7.40298 18.9473 9.79169C18.9473 12.1804 17.9492 14.4713 16.1725 16.1604L14.8811 17.3747C13.9294 18.2622 12.6942 19.4042 11.1753 20.8006C10.7188 21.2202 10.1087 21.4548 9.47371 21.4548C8.83872 21.4548 8.22857 21.2202 7.77208 20.8006L3.97386 17.2878C3.49587 16.8424 3.09621 16.4665 2.77489 16.1604C1.89514 15.324 1.19729 14.3312 0.721172 13.2384C0.245055 12.1457 0 10.9745 0 9.79169C0 8.60891 0.245055 7.43771 0.721172 6.34497C1.19729 5.25223 1.89514 4.25935 2.77489 3.42302ZM15.0182 4.51946C14.2899 3.82717 13.4254 3.27803 12.4739 2.90339C11.5224 2.52875 10.5026 2.33595 9.47278 2.336C8.44293 2.33605 7.42317 2.52894 6.47173 2.90367C5.52029 3.2784 4.6558 3.82762 3.92762 4.51998C3.19944 5.21234 2.62183 6.03428 2.22777 6.93886C1.83371 7.84344 1.63092 8.81296 1.63097 9.79206C1.63102 10.7712 1.83391 11.7407 2.22807 12.6452C2.62222 13.5497 3.19992 14.3716 3.92817 15.0639L5.54711 16.5824C6.43782 17.4106 7.55774 18.445 8.90686 19.6855C9.05899 19.8252 9.26222 19.9033 9.47371 19.9033C9.6852 19.9033 9.88843 19.8252 10.0406 19.6855L13.7343 16.2721C14.2457 15.7956 14.6736 15.3928 15.0182 15.0639C16.4886 13.6659 17.3147 11.7698 17.3147 9.79273C17.3147 7.81566 16.4886 5.91956 15.0182 4.52153M9.47371 6.97197C9.90263 6.97197 10.3274 7.05229 10.7236 7.20834C11.1199 7.3644 11.48 7.59312 11.7832 7.88147C12.0865 8.16981 12.3271 8.51213 12.4913 8.88887C12.6554 9.26561 12.7399 9.6694 12.7399 10.0772C12.7399 10.485 12.6554 10.8887 12.4913 11.2655C12.3271 11.6422 12.0865 11.9845 11.7832 12.2729C11.48 12.5612 11.1199 12.79 10.7236 12.946C10.3274 13.1021 9.90263 13.1824 9.47371 13.1824C8.61793 13.1675 7.80248 12.8339 7.2028 12.2533C6.60312 11.6727 6.26714 10.8914 6.26714 10.0777C6.26714 9.26396 6.60312 8.48274 7.2028 7.90211C7.80248 7.32149 8.61793 6.98786 9.47371 6.97301M9.47371 8.52458C9.0403 8.52458 8.62464 8.68826 8.31817 8.97963C8.0117 9.27099 7.83953 9.66616 7.83953 10.0782C7.83953 10.4903 8.0117 10.8854 8.31817 11.1768C8.62464 11.4682 9.0403 11.6319 9.47371 11.6319C9.89968 11.6214 10.3045 11.4532 10.6019 11.1631C10.8993 10.8729 11.0657 10.4838 11.0657 10.0787C11.0657 9.67362 10.8993 9.28454 10.6019 8.99441C10.3045 8.70428 9.89968 8.53606 9.47371 8.52561"
            fill="#FF8267"
          />
        </svg>
      }
      text={`${ad.city?.name || "Location not specified"}${
        ad?.state?.name ? `, ${ad?.state?.name}` : ""
      }${ad?.country?.name ? `, ${ad?.country?.name}` : ""}`}
    />
    <MetadataItem
      icon={
        <svg
          width="23"
          height="23"
          viewBox="0 0 23 23"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M11.3349 1.36023C5.62917 1.36023 1 5.98939 1 11.6951C1 17.4008 5.62917 22.03 11.3349 22.03C17.0406 22.03 21.6698 17.4008 21.6698 11.6951C21.6698 5.98939 17.0406 1.36023 11.3349 1.36023Z"
            stroke="#FF8267"
            strokeWidth="1.72248"
            strokeMiterlimit="10"
          />
          <path
            d="M11.335 4.80505V12.5562H16.5024"
            stroke="#FF8267"
            strokeWidth="1.72248"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      }
      text={moment(ad.createdAt).fromNow()}
    />
  </div>
);

const MetadataItem: React.FC<{ icon: React.ReactNode; text: string }> = ({
  icon,
  text,
}) => (
  <div className="flex items-center gap-[5px] whitespace-nowrap overflow-hidden line-clamp-1 text-ellipsis">
    <span className="w-[12px] h-[12px] mr-0.5 flex items-center justify-center">
      {icon}
    </span>
    <p className="text-[10px] xl:text-[12.11px] text-ellipsis overflow-hidden text-[#6F6D6D] font-medium">
      {text}
    </p>
  </div>
);

const AdTags: React.FC<{ ad: any }> = ({ ad }) => (
  <div className="mt-3.5 font-semibold text-[13.58px] text-theme bg-[#F2F4F8] px-5 py-1 text-center rounded-[5px] overflow-hidden text-ellipsis whitespace-nowrap min-w-[80px] max-w-full">
    {Array.isArray(ad.advertisement_tag) && ad.advertisement_tag.length > 0
      ? ad.advertisement_tag.map((tag: any) => tag.name).join(", ")
      : "No Tag Available"}
  </div>
);

const AdPrice: React.FC<{ ad: any }> = ({ ad }) => (
  <h4 className="mt-2.5 mb-[10.45px]  font-medium text-[14px] text-theme-orange ">
    {ad.pricing === "range"
      ? `$ ${ad.minPrice} - $ ${ad.maxPrice}`
      : `$  ${ad.price}`}

    {ad.price_type === 1
      ? " (Fixed)"
      : ad.price_type === 2
        ? " (Percentage)"
        : ""}
  </h4>
);

const AdFooter: React.FC<{
  ad?: any;
  setIsModalOpen?: any;
  handalLike?: any;
  like?: boolean;
  loading?: boolean;
}> = ({ ad, setIsModalOpen, handalLike, like, loading }) => (
  <div className="h-[55px] flex items-center justify-between px-4 border-t-[1.2px] border-[#ECECEC]">
    <div className="flex gap-x-[15px] items-center">
      <IconButton
        onClick={handalLike}
        icon={
          loading ? (
            <div className="w-5 h-5 border-2 border-gray-300 border-t-[#f7414f] rounded-full animate-spin"></div>
          ) : (
            <svg
              width="18"
              height="16"
              viewBox="0 0 18 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className={`${like ? "fill-[#f7414f] stroke-[#f7414f]" : "stroke-[#888F96]"
                } scale-100 group-hover:scale-[1.2] duration-200 group-hover:fill-[#f7414f] group-hover:stroke-[#f7414f]`}
            >
              <path
                d="M15.7161 8.92474L10.522 14.1197C10.1777 14.464 9.71068 14.6574 9.22375 14.6574C8.73683 14.6574 8.26983 14.464 7.92547 14.1197L2.73142 8.92566C2.30206 8.50004 1.961 7.99381 1.72781 7.43603C1.49462 6.87824 1.37389 6.2799 1.37257 5.67533C1.37125 5.07077 1.48935 4.47189 1.72009 3.91309C1.95084 3.35429 2.28968 2.84657 2.71718 2.41908C3.14467 1.99159 3.65239 1.65274 4.21119 1.422C4.76999 1.19125 5.36886 1.07315 5.97343 1.07447C6.57799 1.0758 7.17634 1.19652 7.73412 1.42971C8.29191 1.6629 8.79814 2.00397 9.22375 2.43333C10.0883 1.59034 11.2501 1.12189 12.4575 1.12945C13.665 1.13702 14.8209 1.61999 15.6748 2.47375C16.5286 3.32751 17.0118 4.4833 17.0195 5.69076C17.0272 6.89822 16.559 8.06011 15.7161 8.92474Z"
                strokeWidth="1.86782"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )
        }
      />
      <IconButton
        onClick={() => {
          setIsModalOpen && setIsModalOpen(true);
        }}
        icon={
          <svg
            width="20"
            height="13"
            viewBox="0 0 20 13"
            fill="none"
            className="scale-100 group-hover:scale-[1.2] duration-200"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M19.5818 6.511C19.5532 6.4519 18.8764 5.0328 17.3816 3.62099C15.3815 1.73493 12.8607 0.737549 10.0796 0.737549C7.29846 0.737549 4.77768 1.73493 2.77991 3.62099C1.28506 5.0328 0.608316 6.4519 0.577414 6.511C0.525077 6.62306 0.498047 6.7442 0.498047 6.86669C0.498047 6.98917 0.525077 7.11031 0.577414 7.22237C0.605998 7.2822 1.28274 8.70058 2.77836 10.1124C4.77768 11.9984 7.29846 12.9951 10.0796 12.9951C12.8607 12.9951 15.3815 11.9984 17.3785 10.1124C18.8741 8.70058 19.5509 7.2822 19.5794 7.22237C19.6321 7.11046 19.6596 6.9894 19.66 6.86692C19.6604 6.74443 19.6337 6.62322 19.5818 6.511ZM16.0235 8.91873C14.3648 10.4611 12.3655 11.244 10.0796 11.244C7.79366 11.244 5.79434 10.4611 4.13803 8.918C3.4863 8.30891 2.92567 7.61865 2.47167 6.86632C2.92581 6.1143 3.48643 5.42429 4.13803 4.81537C5.79511 3.2715 7.79366 2.48863 10.0796 2.48863C12.3655 2.48863 14.3641 3.2715 16.0212 4.81537C16.6728 5.42423 17.2334 6.11425 17.6875 6.86632C17.2334 7.6186 16.6728 8.30885 16.0212 8.918L16.0235 8.91873ZM10.0796 3.65601C9.4073 3.65601 8.75011 3.84429 8.19112 4.19705C7.63213 4.5498 7.19646 5.05118 6.93918 5.63779C6.68191 6.2244 6.61459 6.86988 6.74575 7.49262C6.87691 8.11536 7.20064 8.68738 7.67602 9.13635C8.1514 9.58532 8.75708 9.89108 9.41645 10.0149C10.0758 10.1388 10.7593 10.0752 11.3804 9.83226C12.0015 9.58928 12.5324 9.17781 12.9059 8.64987C13.2794 8.12194 13.4787 7.50126 13.4787 6.86632C13.4777 6.01519 13.1193 5.1992 12.482 4.59736C11.8448 3.99552 10.9808 3.65698 10.0796 3.65601ZM10.0796 8.32555C9.774 8.32555 9.47528 8.23997 9.22119 8.07963C8.96711 7.91929 8.76907 7.69139 8.65213 7.42475C8.53519 7.15811 8.50459 6.8647 8.56421 6.58164C8.62382 6.29858 8.77098 6.03857 8.98706 5.83449C9.20314 5.63041 9.47845 5.49143 9.77816 5.43513C10.0779 5.37882 10.3885 5.40772 10.6709 5.51817C10.9532 5.62861 11.1945 5.81565 11.3643 6.05562C11.534 6.29559 11.6247 6.57771 11.6247 6.86632C11.6247 7.25333 11.4619 7.6245 11.1721 7.89815C10.8824 8.17181 10.4894 8.32555 10.0796 8.32555Z"
              fill="black"
              fillOpacity="0.1"
            />
            <path
              d="M17.0013 9.71299L17.0014 9.7129C18.4097 8.38353 19.0531 7.04968 19.0829 6.98733C19.1014 6.94763 19.1105 6.90613 19.1106 6.86513C19.1107 6.82475 19.1022 6.78387 19.0846 6.74468C19.0363 6.6448 18.3911 5.33021 17.0047 4.02067C15.1076 2.2317 12.722 1.28691 10.0796 1.28691C7.43713 1.28691 5.05171 2.23173 3.15703 4.02045C1.80784 5.29472 1.16056 6.5727 1.07358 6.74691C1.05596 6.78588 1.0474 6.82653 1.0474 6.86669C1.0474 6.90746 1.05622 6.94873 1.07439 6.98825C1.10955 7.06163 1.75344 8.3894 3.15534 9.71277L17.0013 9.71299ZM17.0013 9.71299C15.1075 11.5016 12.7222 12.4457 10.0796 12.4457C7.43713 12.4457 5.05168 11.5016 3.15546 9.7129L17.0013 9.71299ZM10.0792 4.20537C9.50897 4.20544 8.95386 4.36531 8.4843 4.66163C8.01493 4.95783 7.65403 5.37562 7.44228 5.85844C7.23072 6.34081 7.17594 6.86961 7.28332 7.3794C7.39075 7.88949 7.65682 8.36258 8.05323 8.73696C8.44997 9.11166 8.95915 9.37007 9.51788 9.47503C10.0767 9.58001 10.6556 9.52589 11.1802 9.32066C11.7047 9.1155 12.1479 8.77001 12.4574 8.33259C12.7664 7.89578 12.9292 7.38581 12.9294 6.86698L10.0792 4.20537ZM10.0792 4.20537C10.8447 4.20625 11.5726 4.49409 12.1048 4.99675C12.636 5.49844 12.9285 6.17173 12.9294 6.86692L10.0792 4.20537ZM17.0388 8.66279C17.4593 8.19288 17.834 7.68667 18.1578 7.15021L18.3292 6.86629L18.1578 6.58238C17.6772 5.78629 17.0843 5.05687 16.3962 4.41396L16.3956 4.41343C14.6359 2.77389 12.5031 1.93927 10.0796 1.93927C7.65606 1.93927 5.52332 2.77389 3.76354 4.41343L3.76294 4.414C3.07493 5.05695 2.48212 5.78633 2.00141 6.58233L1.82997 6.86622L2.00132 7.15016C2.4819 7.94653 3.07475 8.67621 3.76292 9.31936L3.76355 9.31995C5.52261 10.9588 7.65615 11.7934 10.0796 11.7934C12.5031 11.7934 14.6364 10.9588 16.3976 9.32102L17.0885 8.67847L17.0388 8.66279ZM8.02664 6.46842L8.56421 6.58164L8.02664 6.46842C7.94324 6.86443 7.98637 7.27452 8.14903 7.64539C8.3115 8.01583 8.58432 8.32732 8.92801 8.54421C9.27143 8.76093 9.67211 8.87491 10.0796 8.87491C10.6253 8.87491 11.1544 8.67048 11.5493 8.29754C11.9453 7.9236 12.174 7.40949 12.174 6.86632C12.174 6.46183 12.0468 6.06924 11.8127 5.73833C11.5789 5.40785 11.25 5.15483 10.871 5.00656C10.4922 4.85837 10.077 4.82002 9.67673 4.89522C9.27637 4.97043 8.90458 5.15675 8.60986 5.4351C8.31481 5.71376 8.10999 6.0727 8.02664 6.46842Z"
              stroke="#3A4E5F"
              strokeOpacity="0.6"
              strokeWidth="1.09872"
            />
          </svg>
        }
      />
    </div>
    <h5 className="mr-2 text-[15.38px] font-medium text-[#999393]">
      {ad.views} views
    </h5>
  </div>
);

const IconButton: React.FC<{ icon: React.ReactNode; onClick?: any }> = ({
  icon,
  onClick,
}) => (
  <div
    onClick={onClick}
    className="group cursor-pointer w-[37.96px] h-[37.96px] rounded-full bg-[#F2F4F8] hover:bg-[#e6e8eb] flex justify-center items-center"
  >
    {icon}
  </div>
);

export default FeatureAdCard;
