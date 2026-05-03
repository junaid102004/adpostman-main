import React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Dialog, DialogBackdrop } from "@headlessui/react"
import CustomSelect from "@/components/inputFields/CustomSelect"
interface LocationProps {
    id: number
    name: string
}

interface LocationModalProps {
    isOpen: boolean
    onClose: () => void
    locations: LocationProps[]
    states: LocationProps[]
    cities: LocationProps[]
    selectedCountry: number | null
    selectedCountryName: string | null
    setSelectedCountry: (id: number) => void
    setSelectedState: (id: number) => void
    setSelectedCity: (id: number) => void
}

const MultiLevelHandalModal: React.FC<LocationModalProps> = ({
    isOpen,
    onClose,
    locations,
    states,
    cities,
    selectedCountry,
    selectedCountryName,
    setSelectedCountry,
    setSelectedState,
    setSelectedCity,
}) => {
    return (
        <AnimatePresence>
            {isOpen && (
                <Dialog
                    as={motion.div}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-10 overflow-y-auto"
                    onClose={onClose}
                    open={isOpen}
                >
                    <div className="min-h-screen px-4 text-center">
                        <DialogBackdrop transition className="fixed inset-0 bg-gray-800 bg-opacity-75 transition-opacity duration-500 ease-in-out data-[closed]:opacity-0" />
                        <span className="inline-block h-screen align-middle" aria-hidden="true">
                            &#8203;
                        </span>
                        <motion.div
                            initial={{ scale: 0.95, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.95, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="inline-block w-full max-w-md p-6 my-8 overflow-hidden text-left align-middle transition-all transform bg-white shadow-xl rounded-2xl"
                        >
                            <Dialog.Title
                                as="h3"
                                className="text-lg font-medium leading-6 text-gray-900 mb-4"
                            >
                                Select Location
                            </Dialog.Title>
                            <button
                                onClick={onClose}
                                className="absolute top-4 right-4 text-gray-400 hover:text-gray-500"
                            >
                                X
                            </button>
                            <div className="mt-2 space-y-4">
                                <CustomSelect
                                    options={locations.map((location) => ({
                                        value: location.id,
                                        // value: location.id,
                                        label: location.name,
                                    }))}
                                    placeholder={selectedCountryName || "Select Country"}
                                    value={selectedCountry}
                                    onChange={(option: any) => setSelectedCountry(Number(option.value))}
                                />
                                <CustomSelect
                                    options={states.map((state) => ({
                                        value: state.id,
                                        label: state.name,
                                    }))}
                                    placeholder="Select State"
                                    onChange={(option: any) => setSelectedState(Number(option.value))}
                                />
                                <CustomSelect
                                    options={cities.map((city) => ({
                                        value: city.id,
                                        label: city.name,
                                    }))}
                                    placeholder="Select City"
                                    onChange={(option: any) => setSelectedCity(Number(option.value))}
                                />
                            </div>
                            <div className="mt-6">
                                <button
                                    type="button"
                                    className="inline-flex justify-center px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-500"
                                    onClick={onClose}
                                >
                                    Done
                                </button>
                            </div>
                        </motion.div>
                    </div>
                </Dialog>
            )}
        </AnimatePresence>
    )
}

export default MultiLevelHandalModal

