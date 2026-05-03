import type React from "react"
import { useState, useEffect, useRef, useCallback } from "react"
import { MaterialSymbolsInfoOutline } from "@/icons/MaterialSymbolsCalendarToday"
import useFetchApiData from "@/hooks/useFetchApiData"

interface Tag {
  _id: string
  name: string
}

interface TagInputProps {
  maxTags: number
  value: Tag[]
  onChange: (tags: Tag[]) => void
}

function fuzzyMatch(pattern: string, str: string): boolean {
  const patternLower = pattern.toLowerCase()
  const strLower = str.toLowerCase()
  let patternIdx = 0
  let strIdx = 0
  while (patternIdx < patternLower.length && strIdx < strLower.length) {
    if (patternLower[patternIdx] === strLower[strIdx]) {
      patternIdx++
    }
    strIdx++
  }
  return patternIdx === patternLower.length
}

const TagInput: React.FC<TagInputProps> = ({ maxTags, value, onChange }) => {
  const [inputValue, setInputValue] = useState<string>("")
  const [suggestions, setSuggestions] = useState<Tag[]>([])
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [selectedIndex, setSelectedIndex] = useState(-1)
  const inputRef = useRef<HTMLInputElement>(null)
  const suggestionsRef = useRef<HTMLUListElement>(null)

  const {
    data: tagData,
    loading: tagLoading,
    error: tagError,
  } = useFetchApiData<any>({ url: "tag-datatable" })

  // const debouncedRefetch = useCallback(
  //   debounce((query: string) => refetch({ query }), 300),
  //   [refetch],
  // )

  useEffect(() => {
    if (tagData && tagData.record) {
      setSuggestions(tagData.record)
    }
  }, [tagData])

  const addTag = (tag: Tag) => {
    if (value?.length < maxTags && tag && !value?.some((t) => t._id === tag._id)) {
      onChange([...value, tag])
      setInputValue("")
      setShowSuggestions(false)
      setSelectedIndex(-1)
      inputRef.current?.focus()
    }
  }

  const removeTag = (tagToRemove: string) => {
    onChange(value?.filter((tag) => tag._id !== tagToRemove))
    inputRef.current?.focus()
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault()
      if (selectedIndex !== -1 && filteredSuggestions[selectedIndex]) {
        addTag(filteredSuggestions[selectedIndex])
      } else if (inputValue.trim() !== "") {
        const matchingTag = filteredSuggestions.find(
          (tag) => tag.name.toLowerCase() === inputValue.trim().toLowerCase(),
        )
        if (matchingTag) {
          addTag(matchingTag)
        } else {
          addTag({ _id: inputValue.trim(), name: inputValue.trim() })
        }
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault()
      setSelectedIndex((prev) => (prev < filteredSuggestions.length - 1 ? prev + 1 : 0))
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      setSelectedIndex((prev) => (prev > 0 ? prev - 1 : filteredSuggestions.length - 1))
    } else if (e.key === "Escape") {
      setShowSuggestions(false)
      setSelectedIndex(-1)
    } else if (e.key === "Backspace" && inputValue === "" && value?.length > 0) {
      removeTag(value[value?.length - 1]._id)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value
    setInputValue(newValue)
    setSelectedIndex(-1)
    setShowSuggestions(true)
    if (newValue.length > 0) {
      // debouncedRefetch(newValue)
    }
  }

  const handleInputFocus = () => {
    setShowSuggestions(true)
    if (suggestions.length === 0 && tagData?.data) {
      setSuggestions(tagData.record)
    }
  }

  const filteredSuggestions = suggestions.filter(
    (suggestion) =>
      !value?.some((tag) => tag._id === suggestion._id) &&
      (inputValue === "" || fuzzyMatch(inputValue, suggestion.name)),
  )

  useEffect(() => {
    if (selectedIndex !== -1 && suggestionsRef.current) {
      const selectedElement = suggestionsRef.current.children[selectedIndex] as HTMLLIElement
      if (selectedElement) {
        selectedElement.scrollIntoView({ block: "nearest" })
      }
    }
  }, [selectedIndex])

  return (
    <div className="md:mt-12 mt-5 md:mb-6 mb-3 flex flex-col justify-start">
      <label
        htmlFor="tags"
        className="flex flex-row justify-start items-center gap-1 mb-3 md:mb-8 text-[14px] md:text-[19px] font-medium text-theme dark:text-gray-300"
      >
        <span className="text-theme pr-3">Tags*</span>
        <MaterialSymbolsInfoOutline color="#FF8267" size={16} />
        <span className="text-sub-theme ml-4 font-normal text-[14px] md:text-[19px]">(Maximum {maxTags} Tags Allowed)</span>
      </label>
      <div className="relative">
        <div className="flex flex-wrap items-center gap-2 border border-gray-300 rounded-[13px] mt-4 p-2">
          {value?.map((tag) => (
            <div
              key={tag?._id}
              className="flex items-center px-3 py-1 bg-gray-200 rounded-full text-sm font-medium text-gray-700"
            >
              {tag.name}
              <span className="ml-2 cursor-pointer text-red-500" onClick={() => removeTag(tag._id)}>
                ×
              </span>
            </div>
          ))}
          {value?.length < maxTags && (
            <input
              ref={inputRef}
              type="text"
              placeholder={value?.length === 0 ? "Type your tag here..." : ""}
              value={inputValue}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              onFocus={handleInputFocus}
              onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
              id="tags"
              className="flex-grow py-3 px-4 rounded-[13px] overflow-hidden bg-transparent border-none outline-none text-[14px] md:text-[17px] min-w-[120px]"
              autoComplete="off"
            />
          )}
        </div>
        {showSuggestions && (
          <ul
            ref={suggestionsRef}
            className="absolute z-10 w-full text-theme bg-white border border-gray-300 rounded-md mt-1 max-h-60 overflow-y-auto shadow-lg"
          >
            {filteredSuggestions.length > 0 ? (
              filteredSuggestions.map((suggestion, index) => (
                <li
                  key={suggestion._id}
                  className={`px-4 py-2 cursor-pointer ${index === selectedIndex ? "bg-gray-100" : "hover:bg-gray-50"}`}
                  onClick={() => addTag(suggestion)}
                >
                  {suggestion.name}
                </li>
              ))
            ) : inputValue.trim() !== "" ? (
              <li
                className={`px-4 py-2 cursor-pointer ${selectedIndex === 0 ? "bg-gray-100" : "hover:bg-gray-50"}`}
                onClick={() => addTag({ _id: inputValue.trim(), name: inputValue.trim() })}
              >
                Create new tag : &nbsp; <span className="text-theme-orange">"{inputValue}"</span>
              </li>
            ) : (
              <li className="px-4 py-2 text-gray-500">No suggestions found</li>
            )}
          </ul>
        )}
      </div>
      {tagLoading && <p className="mt-2 text-sm text-gray-500">Loading suggestions...</p>}
      {tagError && <p className="mt-2 text-sm text-red-500">Error loading suggestions</p>}
    </div>
  )
}

export default TagInput

function debounce<F extends (...args: any[]) => any>(func: F, wait: number): (...args: Parameters<F>) => void {
  let timeout: ReturnType<typeof setTimeout> | null = null
  return (...args: Parameters<F>) => {
    if (timeout) clearTimeout(timeout)
    timeout = setTimeout(() => func(...args), wait)
  }
}

