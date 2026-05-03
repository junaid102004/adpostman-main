"use client"

import type React from "react"
import { useState, useEffect, useCallback } from "react"
import CommonBanner from "@/components/home/CommonBanner"
import SubHeading from "@/components/home/SubHeading"
import SearchBox from "@/components/common/SearchBox"
import GreyButton from "@/components/common/GreyButton"
import NewsLetterSubscribe from "@/components/common/NewsLetterSubscribe"
import CourseInfo from "@/components/common/CourseInfo"
import ClientFeedback from "@/components/common/ClientFeedback"
import { MdiArrowLeftThin, MdiArrowRightThin } from "@/icons/MaterialSymbolsCalendarToday"
import AxiosHelper from "@/helper/AxiosHelper"
import { pageAPI } from "@/constant/common"

interface SubSubCategory {
  id: number
  name: string
  image: string
  description: string
  ads_count: number
  businesses_count: number
}

interface SubCategory {
  id: number
  name: string
  image: string
  description: string
  ads_count: number
  businesses_count: number
  cities?: SubSubCategory[]
}

interface ParentCategoryProps {
  id: number
  name: string
  image: string
  cms_image: string
  description: string
  flag: string
  ads_count: number
  businesses_count: number
  states?: SubCategory[]
}

const Page = () => {
  const [parentCategory, setParentCategory] = useState<ParentCategoryProps[]>([])
  const [selectedStateIndex, setSelectedStateIndex] = useState<{ [key: number]: number }>({})
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [page, setPage] = useState<number>(1)
  const [allLoaded, setAllLoaded] = useState<boolean>(false)
  const [expandedCardIndex, setExpandedCardIndex] = useState<number | null>(0)
  const [expandedSubIndex, setExpandedSubIndex] = useState<number | null>(0)
  const [isRotated, setIsRotated] = useState(false)

  const fetchCountries = useCallback(async () => {
    if (!isLoading) return

    try {
      const response = await AxiosHelper.getData(
        "countryWithState?query&orderBy=ads_count&orderDirection=-1&limit=5&stateExits=true",
      )
      const countryData = response.data.data

      const countriesWithStates = await Promise.all(
        countryData.map(async (country: ParentCategoryProps) => {
          const statesResponse = await AxiosHelper.getData(`state-list/${country.id}`)
          const states = statesResponse.data.data
         
          if (states.length > 0) {
            const citiesResponse = await AxiosHelper.getData(`city-list/${states[0].id}`)
            states[0].cities = citiesResponse.data.data
          }

          return {
            ...country,
            states: states,
          }
        }),
      )

      setParentCategory((prevData) => {
        return page === 1 ? countriesWithStates : [...prevData, ...countriesWithStates]
      })

      const initialStateIndices: { [key: number]: number } = {}
      countriesWithStates.forEach((country, index) => {
        if (country.states && country.states.length > 0) {
          initialStateIndices[index] = 0
        }
      })
      setSelectedStateIndex(initialStateIndices)

      if (countriesWithStates.length < 10) {
        setAllLoaded(true)
      }

      setIsLoading(false)
    } catch (error) {
      console.error("Error fetching countries:", error)
      setIsLoading(false)
    }
  }, [isLoading, page])

  const handleStateClick = async (countryIndex: number, stateIndex: number) => {
    if (selectedStateIndex[countryIndex] === stateIndex) return

    try {
      const state = parentCategory[countryIndex].states?.[stateIndex]
      if (!state) return

      const response = await AxiosHelper.getData(`city-list/${state.id}`)
      const citiesData = response.data.data

      setParentCategory((prev) => {
        const updated = [...prev]
        if (updated[countryIndex].states) {
          updated[countryIndex].states = updated[countryIndex].states?.map((s, idx) => {
            if (idx === stateIndex) {
              return { ...s, cities: citiesData }
            }
            return s
          })
        }
        return updated
      })

      setSelectedStateIndex((prev) => ({
        ...prev,
        [countryIndex]: stateIndex,
      }))

      setExpandedSubIndex(stateIndex)
    } catch (error) {
      console.error("Error fetching cities:", error)
    }
  }

  const handleLoadMore = () => {
    setPage((prev) => prev + 1)
    setIsLoading(true)
  }

  const handleToggleDropdown = (mainIndex: number, subIndex: number | null) => {
    setExpandedCardIndex(expandedCardIndex === mainIndex ? null : mainIndex)
    setExpandedSubIndex(subIndex)
    setIsRotated(!isRotated)
  }

  useEffect(() => {
    fetchCountries()
  }, [fetchCountries])

  if (isLoading && page === 1) {
    return <div>Loading...</div>
  }

  return (
    <div>
      <CommonBanner pageAPI={pageAPI?.location2} />

      <div className="custom-container section-gap mx-auto">
        <div className="flex flex-col items-center justify-center px-0.5 xs:px-0">
          <div className="mb-5">
            <SubHeading text={`How it works`} backgroundColor={"#f2f4f8"} textColor={"#93979a"} />
          </div>
          <h3 className="text-center text-3xl sm:text-5xl lg:text-[40px] font-figtree font-extrabold text-theme mb-6">
            Adpostman <span className="text-theme-orange">Locations</span>
          </h3>
          <p className="font-medium text-base sm:text-[20px] text-theme mt-4 text-center px-0.5 md:px-0">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
          </p>
          <SearchBox placeholder="Search Your Location Here" />
        </div>

        <div className="section-gap">
          <h4 className="px-5 text-start text-[30px] font-figtree font-extrabold text-theme lg:mb-8">
            Explore All Locations
          </h4>
          <div className="md:flex mt-12 flex-col xxs:px-4 md:w-full sm:px-5 justify-center xs:px-5">
            {parentCategory.map((country, mainIndex) => (
              <div
                key={mainIndex}
                className="border md:flex xxs:mb-5 grid grid-cols-1 w-full rounded-[30px] overflow-hidden md:mb-8 sm:mb-4 xs:mb-5"
              >
                <div className="md:w-[38%] flex-rows relative">
                  <div className="w-full md:h-[460px] xxs:h-[550px]">
                    <img
                      className="w-full h-full object-cover"
                      src={country.image || "/placeholder.svg"}
                      alt={country.name}
                    />
                  </div>
                  <div className="absolute xxs:bottom-9 md:bottom-5 left-3 p-2">
                    <div className="flex xl:flex-row xxs:flex-col lg:gap-2 md:flex-col">
                      <div className="md:flex pr-3">
                        <div className="md:w-[50%] md:h-[50%] xxs:w-[150px] xl:w-[90px] xl:h-[60px] xxs:h-[100px] md:mb-1 object-cover xxs:object-contain overflow-hidden">
                          <img
                            className="w-full h-full xxs:w-[100px] md:w-[80px] md:h-[80px] xxs:h-[100px] lg:w-[90px] lg:h-[60px] object-contain"
                            src={country.flag || "/placeholder.svg"}
                            alt={country.name}
                          />
                        </div>
                      </div>
                      <div className="flex xxs:px-0 md:pl-0 lg:pl-0 flex-col">
                        <h4 className="text-[25px] font-lexend text-white leading-[1]">{country.name}</h4>
                        <p className="mt-3 leading-tight lg:text-[12px] font-normal sm:text-[15px] xxs:text-[12px] font-lexend text-white overflow-hidden">
                          <div
                            dangerouslySetInnerHTML={{
                              __html: country.description,
                            }}
                          />
                        </p>
                        <div className="mt-2 flex flex-wrap flex-row justify-start gap-4">
                          <p className="lg:text-[13px] xxs:text-[15px] font-lexend text-white border-b-2">
                            Ads ({country.ads_count})
                          </p>
                          <p className="lg:text-[13px] xxs:text-[15px] font-lexend text-white border-b-2">
                            Business ({country.businesses_count})
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="absolute md:hidden bottom-3 right-3">
                    <svg
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                      style={{ width: "50px", height: "50px" }}
                      className={`bg-contain text-white transition-transform duration-500 ${
                        isRotated ? "rotate-180" : "rotate-0"
                      }`}
                      onClick={() => handleToggleDropdown(mainIndex, null)}
                    >
                      <path d="m0 0h24v24h-24z" fill="none" />
                      <path d="m12 15-4.243-4.243 1.415-1.414 2.828 2.829 2.828-2.829 1.415 1.414z" fill="white" />
                    </svg>
                  </div>
                </div>
                <div className="md:hidden px-4 w-full overflow-y-auto max-h-[420px]">
                  {expandedCardIndex === mainIndex && (
                    <>
                      {country.states?.map((state, subIndex) => (
                      
                        <div key={subIndex}>
                          <Card
                            index={subIndex}
                            type={1}
                            {...state}
                            isActive={subIndex === selectedStateIndex[mainIndex]}
                            onClick={() => handleStateClick(mainIndex, subIndex)}
                          />
                        
                          {expandedSubIndex === subIndex && (
                            <div
                              className="bg-[#EBF0FA] rounded-md mb-4 overflow-y-auto max-h-[460px] scrollbar-thin scrollbar-thumb-subtheme"
                              style={{ zIndex: 20 }}
                            >
                              {state.cities && state.cities.length > 0 ? (
                                state.cities.map((city, index) => (
                                  <Card key={index} index={index} {...city} isActive={false} onClick={() => {}} />
                                ))
                              ) : (
                                <div className="px-4 text-red-400 bg-white">No cities available</div>
                              )}
                            </div>
                          )}
                        </div>
                      ))}
                    </>
                  )}
                </div>
                <div className="hidden md:flex md:w-[62%] bg-cover m-0 p-0 overflow-x-hidden items-stretch">
                  <div className="bg-white overflow-y-auto flex flex-col md:gap-1 p-3 gap-4 xl:gap-5 overflow-x-hidden md:w-[50%] max-h-[460px] rtl scrollbar-gutter-stable">
                    {country.states?.map((state, subIndex) => (
                      
                      <Card
                        key={subIndex}
                        index={subIndex}
                        type={1}
                        {...state}
                        isActive={subIndex === selectedStateIndex[mainIndex]}
                        onClick={() => handleStateClick(mainIndex, subIndex)}
                      />
                    ))}
                  </div>
                  <div className="bg-[#EBF0FA] m-0 xl:p-2 overflow-y-auto flex xl:gap-5 flex-col items-center md:gap-1 gap-4 w-[50%] max-h-[460px]">
                    {country.states?.[selectedStateIndex[mainIndex]]?.cities?.map((city, index) => (
                      <Card key={index} index={index} {...city} isActive={false} onClick={() => {}} />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mb-[90px]">
            {!allLoaded && <GreyButton text="More Locations" onClick={handleLoadMore} />}
          </div>
        </div>

        <div className="">
          <div className="sm:px-5">
            <div className="bg-theme-light-blue flex flex-col sm:text-[20px] justify-center md:h-[280px] py-4 p-10 rounded-[29px] sm:h-[100px] md:mx-4 xxs:h-[100px]">
              <h3 className="text-center text-3xl sm:text-[28px] lg:text-[48px] leading-10 font-figtree font-extrabold text-theme">
                Advertise Your <span className="text-theme-orange">Business</span>
              </h3>
            </div>
          </div>

          <div>
            <CourseInfo />
            <ClientFeedback />
          </div>

          <NewsLetterSubscribe />
        </div>
      </div>
    </div>
  )
}

export default Page

interface CardProps {
  id?: number
  name?: string
  image?: string
  description?: string
  ads_count?: number
  businesses_count?: number
  type?: number
  index?: number
  isActive?: boolean
  onClick?: () => void
}

const Card: React.FC<CardProps> = ({
  id,
  name,
  image,
  description,
  ads_count,
  businesses_count,
  type,
  index,
  isActive,
  onClick,
}) => {
  const [isHovered, setIsHovered] = useState(false)
 
  return (
    <div
      className={`${index == 0 ? "mt-5" : ""} xl:p-3 xl:h-[90px] xl:gap-6 ${
        type === 1 ? "xl:w-[330px]" : "xl:w-[310px] xxs:px-5 xs:px-3 md:p-3"
      } xxs:mb-2 md:mb-0 xxs:pb-1 md:pb:0`}
    >
      <div
        className={`flex xxs:flex-col xs:flex-row md:flex-col xl:flex-row ${
          isActive || isHovered ? "bg-[#EBF0FA]" : "hover:bg-theme-light-blue bg-white"
        } gap-3 xl:gap-1 drop-shadow-sm group rounded-[13px] border shadow-sm ${isActive ? "active" : ""}`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={onClick}
      >
        <div className="xl:pl-2 xs:pl-2 xxs:items-center md:pl-0 xxs:pl-0 flex flex-col md:items-center xs:justify-center">
          <div
            className={`xxs:w-[95%] xxs:mt-3 xs:mt-0 xxs:h-[80%] xs:w-[55px] xs:h-[55px] md:mt-3 xl:mt-0 xl:w-[55px] xl:h-[55px] md:items:center md:w-[95%] md:h-[100%] border ${
              isActive || isHovered ? "bg-theme-orange" : "bg-theme-light-blue"
            } rounded-[7px] xxs:bg-cover xs:bg-contain flex items-center overflow-hidden relative`}
          >
            <img className="w-full h-full" src={image || "/placeholder.svg"} alt={name} loading="lazy" />
          </div>
        </div>
        <div className="flex flex-col p-2 flex-grow">
          <h4 className="text-[13px] font-lexend font-extrabold text-theme">{name}</h4>
          <p className="text-[10px] font-lexend text-[#6F6D6D] line-clamp-2">
            {description || "No description No description No description No description No description"}
          </p>
          <div className="flex flex-row justify-start gap-2 mt-2">
            <div
              className={`${
                isActive || isHovered ? "bg-[#DEE5F4]" : "bg-[#F2F4F8]"
              } text-[#3A4E5F] text-[10px] px-2 py-1 table rounded whitespace-nowrap`}
            >
              Ads ({ads_count})
            </div>
            <div
              className={`${
                isActive || isHovered ? "bg-[#DEE5F4]" : "bg-[#F2F4F8]"
              } text-[#3A4E5F] text-[10px] px-2 py-1 table rounded whitespace-nowrap`}
            >
              Business ({businesses_count})
            </div>
          </div>
        </div>
        {type === 1 && (
          <div
            className={`overflow-hidden absolute top-[40%] right-0 translate-x-[50%] w-[27px] h-[27px] ${
              isActive ? "bg-theme-orange" : "bg-theme"
            } rounded-full flex items-center justify-center transition-transform duration-300 ease-in-out transform ${
              isActive ? "rotate-[270deg] md:rotate-[180deg]" : "rotate-[180deg] md:rotate-0"
            }`}
          >
            {/* {isActive ? <MdiArrowLeftThin size={15} color="#fff" /> : <MdiArrowRightThin size={15} color="#fff" />} */}
            <MdiArrowLeftThin size={15} color="#fff" />
          </div>
        )}
      </div>
    </div>
  )
}

