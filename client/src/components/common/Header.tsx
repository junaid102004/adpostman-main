import { Dispatch, SetStateAction, useState, useEffect } from "react";
import Link from "next/link";
import SimpleLineIconsMagnifier from "@/icons/SimpleLineIconsMagnifier";
import PhGlobeSimple from "@/icons/PhGlobeSimple";
import TeenyiconsAlignTextJustifySolid from "@/icons/TeenyiconsAlignTextJustifySolid";
import { useAppSelector } from "@/lib/hooks";
import MaterialSymbolsAddRounded from "@/icons/MaterialSymbolsAddRounded";
import MaterialSymbolsArrowDropDown from "@/icons/MaterialSymbolsArrowDropDown";
import { useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import { logout } from "@/lib/features/user/userSlice";
import GoogleTranslate from "../../components/GoogleTranslate";
import SearchModal from "./SearchModal";

const Header = ({
  setOpen,
}: {
  setOpen: Dispatch<SetStateAction<boolean>>;
}) => {
  const [showLoginBox, setShowLoginBox] = useState(false);
  const [showSearchModal, setShowSearchModal] = useState(false);
  const { settings } = useAppSelector((store) => store.theme);
  const { isLogin } = useAppSelector((store) => store.user);
  const [isClient, setIsClient] = useState(false); // Track client-side rendering

  const dispatch = useDispatch();
  const router = useRouter();

  useEffect(() => {
    setIsClient(true); // Mark that the component is running on the client
  }, []);

  const handleLogout = () => {
    dispatch(logout());
    router.push("/login");
  };

  return (
    <div className="w-full flex flex-col items-center py-4 px-5  2xl:px-[67px] relative bg-white">
      <div className="w-full flex  justify-between items-center  mx-auto ">
        <div className="items-center hidden cmd:flex">
          <div className="flex items-center">
            <span
              onClick={() => (setOpen(true), setShowLoginBox(false))}
              className="cursor-pointer mr-5 lg:mr-10 w-[48.63px] h-[35.15px] border-[1.5px] border-[#cccccc] rounded hidden cmd:flex justify-center items-center"
            >
              <TeenyiconsAlignTextJustifySolid />
            </span>
            <span
              // className="mr-5 lg:mr-10 h-full rounded flex justify-center items-center"
              className="mr-5 lg:mr-10 cursor-pointer w-[35.15px] h-[35.15px] border-[1.5px] border-[#cccccc] rounded flex justify-center items-center">
              <PhGlobeSimple />
              {/* <GoogleTranslate /> */}
            </span>
            <span
              className="mr-5 lg:mr-10 cursor-pointer w-[35.15px] h-[35.15px] border-[1.5px] border-[#cccccc] rounded flex justify-center items-center"
              onClick={() => setShowSearchModal(true)}
            >
              <SimpleLineIconsMagnifier />
            </span>
          </div>
        </div>
        <Link href={"/"}>
          <div className="max-w-[150px] sm:max-w-[160px] lg:max-w-[231px] mr-4 xl:mr-0">
            {settings?.logo ? (
              <img
                src={settings.logo}
                className="w-full"
                alt="Logo"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gray-200 animate-pulse">
                <span className="text-gray-500 text-lg font-semibold px-3">Adpostman...</span>
              </div>
            )}
          </div>
        </Link>
        <div className="hidden md:flex items-center gap-5 ">
          <Link href={"/post-your-business"}>
            <span className="w-[145.53px] h-[35.73px] flex items-center justify-center rounded-[4.78px] border-[0.56px] border-[#CCCCCC] text-[14.04px] capitalize text-theme font-semibold font-lexend">
              List your business
            </span>
          </Link>
          <Link href={"/post-your-ad"}>
            <div className="w-[145.59px] h-[35.65px] flex items-center bg-theme rounded-[4.78px] ">
              <span className="flex items-center ml-2 text-center rounded-[4.78px]  w-full h-full text-[14.04px] capitalize text-[#ffff] overflow-hidden font-medium relative font-lexend">
                Post Your Ad
                <div className="flex items-center justify-center bg-[#4F6679] w-[68px] h-[42px] absolute -right-[15px] -top-[0] font-medium rotate-[305deg] ">
                  <MaterialSymbolsAddRounded className="text-lg rotate-[54deg]" />
                </div>
              </span>
            </div>
          </Link>
          <div
            onClick={() => setShowLoginBox(!showLoginBox)}
            className="relative flex justify-center items-center gap-1 cursor-pointer"
          >
            <span>
              <img src={"/images/user.svg"} alt="User" />
            </span>
            <MaterialSymbolsArrowDropDown
              width={20}
              height={20}
              className="text-theme"
            />
            <div
              className={`${showLoginBox ? `block` : `hidden`
                } absolute top-[130%] cmd:-right-2 z-50 shadow-md bg-[#f2f4f8] rounded-lg overflow-hidden`}
            >
              {isClient && isLogin ? ( // Only render after client-side check
                <>
                  <Link
                    href={"/dashboard"}
                    className="block border-b-[0.01px] bg-gray-50 py-1.5 px-8 duration-300  text-theme hover:bg-theme hover:text-white font-lexend"
                  >
                    Dashboard
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="block w-full text-left border-b-[0.01px] bg-gray-50 py-1.5 px-8 duration-300 text-theme hover:bg-theme hover:text-white font-lexend"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href={"/login"}
                    className="block border-b-[0.01px] bg-gray-50 py-1.5 px-8 duration-300  text-theme hover:bg-theme hover:text-white font-lexend"
                  >
                    Login
                  </Link>
                  <Link
                    href={"/register"}
                    className="block border-b-[0.01px] bg-gray-50 py-1.5 px-8 duration-300  text-theme hover:bg-theme hover:text-white font-lexend"
                  >
                    Register
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
        <button onClick={() => setOpen(true)} className={`py-4  cmd:hidden`}>
          <TeenyiconsAlignTextJustifySolid />
        </button>
      </div>
      <SearchModal isOpen={showSearchModal} onClose={() => setShowSearchModal(false)} />
    </div>
  );
};

export default Header;
