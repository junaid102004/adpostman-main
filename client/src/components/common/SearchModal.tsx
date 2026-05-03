'use client'

import { useState, useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { MaterialSymbolsAddRounded } from '@/icons/MaterialSymbolsCalendarToday'

interface SearchModalProps {
    isOpen: boolean
    onClose: () => void
}

const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose }) => {
    const [mounted, setMounted] = useState(false)
    const [searchTerm, setSearchTerm] = useState('')
    const [isSearching, setIsSearching] = useState(false)
    const modalRef = useRef<HTMLDivElement>(null)
    const inputRef = useRef<HTMLInputElement>(null)

    useEffect(() => {
        setMounted(true)

        const handleOutsideClick = (event: MouseEvent) => {
            if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
                onClose()
            }
        }

        if (isOpen) {
            document.addEventListener('mousedown', handleOutsideClick)
            inputRef.current?.focus()
        }

        return () => {
            document.removeEventListener('mousedown', handleOutsideClick)
        }
    }, [isOpen, onClose])

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!searchTerm.trim()) return

        setIsSearching(true)
        // Simulate search delay
        await new Promise(resolve => setTimeout(resolve, 1500))
        console.log('Searching for:', searchTerm)
        setIsSearching(false)
    }

    if (!mounted) return null

    const modalContent = (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="fixed inset-0 z-50"
                >
                    <motion.div
                        initial={{ filter: 'blur(0px)' }}
                        animate={{ filter: 'blur(5px)' }}
                        exit={{ filter: 'blur(0px)' }}
                        transition={{ duration: 0.3 }}
                        className="absolute inset-0 bg-theme bg-opacity-80 backdrop-filter"
                    />
                    <div className="relative z-10 container mx-auto px-4 h-full flex flex-col justify-center items-center">
                        <motion.div
                            ref={modalRef}
                            initial={{ y: -50, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: -50, opacity: 0 }}
                            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                            className="relative w-full max-w-3xl bg-theme-light-blue rounded-2xl shadow-2xl overflow-hidden"
                        >
                            <div className="p-8">
                                <form onSubmit={handleSearch} className="relative">
                                    <input
                                        ref={inputRef}
                                        type="text"
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        placeholder="Search for anything..."
                                        className="w-full px-6 py-4 text-xl text-theme-blue bg-white border-2 border-theme border-opacity-20 rounded-full focus:outline-none focus:ring-2 focus:ring-theme-orange focus:border-transparent transition-all duration-200"
                                    />
                                    <button
                                        type="submit"
                                        disabled={isSearching}
                                        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-theme-orange text-white rounded-full p-3 hover:bg-opacity-90 transition-colors duration-200 disabled:bg-theme-light-blue"
                                    >
                                        {isSearching ? (
                                            <motion.div
                                                animate={{ rotate: 360 }}
                                                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                                            >
                                                <MaterialSymbolsAddRounded className="text-lg rotate-[54deg]" />
                                            </motion.div>
                                        ) : (
                                            <MaterialSymbolsAddRounded className="text-lg rotate-[54deg]" />
                                        )}
                                    </button>
                                </form>
                                {/* <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.2 }}
                                    className="text-center text-theme-blue"
                                >
                                    <p className="text-lg mb-4 font-semibold">Popular Searches</p>
                                    <div className="flex flex-wrap justify-center gap-3">
                                        {['Business', 'Technology', 'Health', 'Education', 'Travel'].map((term, index) => (
                                            <motion.button
                                                key={term}
                                                initial={{ opacity: 0, y: 20 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: 0.3 + index * 0.1 }}
                                                onClick={() => setSearchTerm(term)}
                                                className="px-4 py-2 bg-white text-theme-blue rounded-full hover:bg-theme-orange hover:text-white transition-all duration-200 transform hover:scale-105 shadow-md"
                                            >
                                                {term}
                                            </motion.button>
                                        ))}
                                    </div>
                                </motion.div> */}
                            </div>
                        <motion.button
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ delay: 0.4 }}
                            onClick={onClose}
                            className="absolute top-2 right-4 text-xl font-semibold font-figtree text-theme hover:text-theme-orange transition-colors duration-200"
                        >
                            X
                        </motion.button>
                        </motion.div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    )

    return createPortal(modalContent, document.body)
}

export default SearchModal

