"use client"

import React, { useState, useEffect } from 'react'
import { useFormik, FormikHelpers } from 'formik'
import * as Yup from 'yup'
import AxiosHelper from '@/helper/AxiosHelper'
import { useRouter } from 'next/navigation'

interface Category {
    id: number;
    name: string;
}

interface User {
    id: number;
    name: string;
}

interface Country {
    id: number;
    name: string;
}

interface State {
    id: number;
    name: string;
}

interface City {
    id: number;
    name: string;
}

interface EditAdModalProps {
    onClose: () => void;
}

const times = [
    "12:00", "12:30", "01:00", "01:30", "02:00", "02:30", "03:00", "03:30",
    "04:00", "04:30", "05:00", "05:30", "06:00", "06:30", "07:00", "07:30",
    "08:00", "08:30", "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
]

const periods = ["AM", "PM"]

type Day = "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday" | "Sunday"

interface SelectedHours {
    [key: string]: {
        open: string;
        close: string;
        openPeriod: string;
        closePeriod: string;
    };
}

interface FormValues {
    category_id: string;
    country_id: string;
    state_id: string;
    city_id: string;
    title: string;
    description: string;
    tags: string[];
    switchPriceValue: boolean;
    priceOption: string;
    priceType: string;
    currency: string;
    price: string;
    priceUnit: string;
    switchAdLabelValue: boolean;
    adLabel: string;
    switchConditionValue: boolean;
    condition: string;
    switchBusinessLabel: boolean;
    businessLabel: string;
    switchTimeInBusiness: boolean;
    timeInBusiness: string;
    switchHoursValue: boolean;
    hours: string;
    selectedHours: SelectedHours;
    specialties: string[];
}

const validationSchema = Yup.object().shape({
    switchPriceValue: Yup.boolean().default(false),
    switchAdLabelValue: Yup.boolean().default(false),
    switchConditionValue: Yup.boolean().default(false),
    switchHoursValue: Yup.boolean().default(false),
    switchBusinessLabel: Yup.boolean().default(false),
    switchTimeInBusiness: Yup.boolean().default(false),
    title: Yup.string()
        .required("This field is required")
        .min(2, "Title must be at least 2 characters")
        .max(50, "Title cannot exceed 50 characters"),
    description: Yup.string()
        .required("This field is required")
        .min(10, "Description must be at least 10 characters"),
    tags: Yup.array().of(Yup.string()).min(1, "At least one tag is required"),
    priceType: Yup.string().when("switchPriceValue", {
        is: true,
        then: (schema) => schema.required("Price Type is required"),
        otherwise: (schema) => schema.nullable().notRequired(),
    }),
    currency: Yup.string().when("switchPriceValue", {
        is: true,
        then: (schema) => schema.required("Currency is required"),
        otherwise: (schema) => schema.nullable().notRequired(),
    }),
    price: Yup.number().when("switchPriceValue", {
        is: true,
        then: (schema) =>
            schema.required("Price is required").min(0, "Price cannot be negative"),
        otherwise: (schema) => schema.nullable().notRequired(),
    }),
    priceUnit: Yup.string().when("switchPriceValue", {
        is: true,
        then: (schema) => schema.required("Price Unit is required"),
        otherwise: (schema) => schema.nullable().notRequired(),
    }),
    priceOption: Yup.string().when("switchPriceValue", {
        is: true,
        then: (schema) => schema.required("Please select a price option"),
        otherwise: (schema) => schema.nullable().notRequired(),
    }),
    adLabel: Yup.string().when("switchAdLabelValue", {
        is: true,
        then: (schema) => schema.required("Please select a label option"),
        otherwise: (schema) => schema.nullable().notRequired(),
    }),
    businessLabel: Yup.string().when("switchBusinessLabel", {
        is: true,
        then: (schema) => schema.required("Please select a Business label option"),
        otherwise: (schema) => schema.nullable().notRequired(),
    }),
    timeInBusiness: Yup.string().when("switchTimeInBusiness", {
        is: true,
        then: (schema) =>
            schema.required("Please select a Time in Business label option"),
        otherwise: (schema) => schema.nullable().notRequired(),
    }),
    condition: Yup.string().when("switchConditionValue", {
        is: true,
        then: (schema) => schema.required("Please select a condition option"),
        otherwise: (schema) => schema.nullable().notRequired(),
    }),
    hours: Yup.string().when("switchHoursValue", {
        is: true,
        then: (schema) => schema.required("Please select a hours option"),
        otherwise: (schema) => schema.nullable().notRequired(),
    }),
})

const EditAdModal: React.FC<EditAdModalProps> = ({ onClose }) => {
    const router = useRouter();
    const [categories, setCategories] = useState<Category[]>([]);
    const [users, setUsers] = useState<User[]>([]);
    const [countries, setCountries] = useState<Country[]>([]);
    const [states, setStates] = useState<State[]>([]);
    const [cities, setCities] = useState<City[]>([]);
    const [headingType, setHeadingType] = useState(1);
    const [selectedDays, setSelectedDays] = useState<{ [key in Day]: boolean }>({
        Monday: false,
        Tuesday: false,
        Wednesday: false,
        Thursday: false,
        Friday: false,
        Saturday: false,
        Sunday: false,
    });

    const handleDaySelection = (day: Day) => {
        setSelectedDays((prevDays) => ({
            ...prevDays,
            [day]: !prevDays[day],
        }));
    };

    useEffect(() => {
        const fetchInitialData = async () => {
            try {
                const categoriesResponse = await AxiosHelper.getData('categories_list');
                setCategories(categoriesResponse?.data?.data || []);

                const usersResponse = await AxiosHelper.getData('users');
                setUsers(usersResponse?.data?.data || []);

                const countriesResponse = await AxiosHelper.getData('countries');
                setCountries(countriesResponse?.data?.data || []);
            } catch (error) {
                console.error('Error fetching initial data:', error);
            }
        };

        fetchInitialData();
    }, []);

    const getStates = async (countryId: string) => {
        try {
            const statesResponse = await AxiosHelper.getData(`states/${countryId}`);
            setStates(statesResponse.data?.data || []);
        } catch (error) {
            console.error('Error fetching states:', error);
        }
    };

    const getCities = async (stateId: string) => {
        try {
            const citiesResponse = await AxiosHelper.getData(`cities/${stateId}`);
            setCities(citiesResponse.data?.data || []);
        } catch (error) {
            console.error('Error fetching cities:', error);
        }
    };

    const formik = useFormik<FormValues>({
        initialValues: {
            category_id: '',
            country_id: '',
            state_id: '',
            city_id: '',
            title: '',
            description: '',
            tags: [],
            switchPriceValue: false,
            priceOption: '',
            priceType: '',
            currency: '',
            price: '',
            priceUnit: '',
            switchAdLabelValue: false,
            adLabel: '',
            switchConditionValue: false,
            condition: '',
            switchBusinessLabel: false,
            businessLabel: '',
            switchTimeInBusiness: false,
            timeInBusiness: '',
            switchHoursValue: false,
            hours: '',
            selectedHours: {},
            specialties: []
        },
        validationSchema,
        onSubmit: (values, { setSubmitting }: FormikHelpers<FormValues>) => {
            // Handle form submission
            setSubmitting(false);
        },
    });

    return (
        <div className="max-w-4xl mx-auto p-4">
            <div className="mb-4 flex justify-between items-center">
                <h1 className="text-2xl font-bold">Edit Advertisement</h1>
                <button
                    onClick={() => router.push('/admin/advertisements')}
                    className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 px-4 rounded inline-flex items-center"
                >
                    <span onClick={() => onClose()}>← Go Back</span>
                </button>
            </div>
            <form onSubmit={formik.handleSubmit} className="space-y-4">
                <div>
                    <label htmlFor="category_id" className="block text-sm font-medium text-gray-700">
                        Category *
                    </label>
                    <select
                        id="category_id"
                        name="category_id"
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        value={formik.values.category_id}
                        className="mt-1 block w-full py-2 px-3 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                    >
                        <option value="">Select Category</option>
                        {categories.map(category => (
                            <option key={category.id} value={category.id.toString()}>
                                {category.name}
                            </option>
                        ))}
                    </select>
                    {formik.touched.category_id && formik.errors.category_id && (
                        <div className="text-red-500 text-sm mt-1">{formik.errors.category_id}</div>
                    )}
                </div>

                <div>
                    <label htmlFor="country_id" className="block text-sm font-medium text-gray-700">
                        Country *
                    </label>
                    <select
                        id="country_id"
                        name="country_id"
                        onChange={(e) => {
                            formik.handleChange(e);
                            getStates(e.target.value);
                        }}
                        onBlur={formik.handleBlur}
                        value={formik.values.country_id}
                        className="mt-1 block w-full py-2 px-3 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                    >
                        <option value="">Select Country</option>
                        {countries.map(country => (
                            <option key={country.id} value={country.id.toString()}>
                                {country.name}
                            </option>
                        ))}
                    </select>
                    {formik.touched.country_id && formik.errors.country_id && (
                        <div className="text-red-500 text-sm mt-1">{formik.errors.country_id}</div>
                    )}
                </div>

                <div>
                    <label htmlFor="state_id" className="block text-sm font-medium text-gray-700">
                        State *
                    </label>
                    <select
                        id="state_id"
                        name="state_id"
                        onChange={(e) => {
                            formik.handleChange(e);
                            getCities(e.target.value);
                        }}
                        onBlur={formik.handleBlur}
                        value={formik.values.state_id}
                        className="mt-1 block w-full py-2 px-3 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                    >
                        <option value="">Select State</option>
                        {states.map(state => (
                            <option key={state.id} value={state.id.toString()}>
                                {state.name}
                            </option>
                        ))}
                    </select>
                    {formik.touched.state_id && formik.errors.state_id && (
                        <div className="text-red-500 text-sm mt-1">{formik.errors.state_id}</div>
                    )}
                </div>

                <div>
                    <label htmlFor="city_id" className="block text-sm font-medium text-gray-700">
                        City *
                    </label>
                    <select
                        id="city_id"
                        name="city_id"
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        value={formik.values.city_id}
                        className="mt-1 block w-full py-2 px-3 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                    >
                        <option value="">Select City</option>
                        {cities.map((city) => (
                            <option key={city.id} value={city.id.toString()}>
                                {city.name}
                            </option>
                        ))}
                    </select>
                    {formik.touched.city_id && formik.errors.city_id && (
                        <div className="text-red-500 text-sm mt-1">{formik.errors.city_id}</div>
                    )}
                </div>

                <div className="mt-4 flex flex-col justify-start">
                    <label
                        htmlFor="title"
                        className="flex flex-row justify-start items-center gap-1 mb-2 text-sm font-medium text-gray-900 dark:text-gray-300"
                    >
                        <span>{headingType == 2 ? "Business Name" : "Ad Title"}*</span>
                    </label>
                    <input
                        type="text"
                        id="title"
                        placeholder={headingType === 2 ? "Business Name" : "Enter Title"}
                        className="bg-white text-gray-900 text-sm rounded-lg border-gray-300 border block w-full p-2.5 focus:border-theme-orange outline-none"
                        {...formik.getFieldProps('title')}
                    />
                    {formik.touched.title && formik.errors.title && (
                        <div className="text-red-500 text-sm mt-1">{formik.errors.title}</div>
                    )}
                </div>

                <div className="mt-8 mb-12 flex flex-col justify-start">
                    <label
                        htmlFor="description"
                        className="flex flex-row justify-start items-center gap-1 mb-4 text-sm font-medium text-gray-900 dark:text-gray-300"
                    >
                        <span>{headingType == 2 ? "Brand Story" : "Description"}*</span>
                    </label>
                    <textarea
                        id="description"
                        placeholder="Enter description"
                        className="bg-white text-gray-900 text-sm rounded-lg border-gray-300 border block w-full p-2.5 focus:border-theme-orange outline-none"
                        rows={5}
                        {...formik.getFieldProps('description')}
                    ></textarea>
                    {formik.touched.description && formik.errors.description && (
                        <div className="text-red-500 text-sm mt-1">{formik.errors.description}</div>
                    )}
                </div>

                {headingType === 2 && (
                    <div className="mt-8 flex flex-col justify-start">
                        <label
                            htmlFor="specialties"
                            className="flex flex-row justify-start items-center gap-1 mb-2 text-sm font-medium text-gray-900 dark:text-gray-300"
                        >
                            <span>Business Specialties*</span>
                            <span className="text-gray-400 font-small">
                                (Maximum 5 specialties)
                            </span>
                        </label>
                        <div className="space-y-2">
                            {[...Array(5)].map((_, index) => (
                                <div key={index} className="flex items-center space-x-2">
                                    <input
                                        type="text"
                                        placeholder={`Specialty ${index + 1}`}
                                        className="bg-white text-gray-900 text-sm rounded-lg border-gray-300 border block w-full p-2.5 focus:border-theme-orange outline-none"
                                        {...formik.getFieldProps(`specialties[${index}]`)}
                                    />
                                    {index > 0 && (
                                        <button
                                            type="button"
                                            onClick={() => {
                                                const newSpecialties = [...formik.values.specialties];
                                                newSpecialties.splice(index, 1);
                                                formik.setFieldValue('specialties', newSpecialties);
                                            }}
                                            className="text-red-500 hover:text-red-700"
                                        >
                                            Remove
                                        </button>
                                    )}
                                </div>
                            ))}
                        </div>
                        {formik?.touched?.specialties && formik?.errors?.specialties && (
                            <div className="text-red-500 text-sm mt-1">{formik?.errors?.specialties}</div>
                        )}
                    </div>
                )}

                <div className="mt-8 flex flex-col justify-start">
                    <label
                        htmlFor="tags"
                        className="flex flex-row justify-start items-center gap-1 mb-2 text-sm font-medium text-gray-900 dark:text-gray-300"
                    >
                        <span>Tags*</span>
                    </label>
                    <input
                        type="text"
                        id="tags"
                        placeholder="Enter tags (comma separated)"
                        className="bg-white text-gray-900 text-sm rounded-lg border-gray-300 border block w-full p-2.5 focus:border-theme-orange outline-none"
                        {...formik.getFieldProps('tags')}
                    />
                    {formik.touched.tags && formik.errors.tags && (
                        <div className="text-red-500 text-sm mt-1">{formik.errors.tags}</div>
                    )}
                </div>

                {headingType == 1 && (
                    <div className="mt-4 flex flex-col justify-start">
                        <label
                            htmlFor="switchPriceValue"
                            className="flex flex-row justify-between items-center gap-1 mb-2 text-sm font-medium text-gray-900 dark:text-gray-300"
                        >
                            <div className="flex flex-row justify-start items-center gap-1 mb-2 text-sm font-medium text-gray-900 dark:text-gray-300">
                                <span>Pricing*</span>
                            </div>
                            <input
                                type="checkbox"
                                id="switchPriceValue"
                                name="switchPriceValue"
                                checked={formik.values.switchPriceValue}
                                onChange={formik.handleChange}
                                className="form-checkbox h-5 w-5 text-indigo-600"
                            />
                        </label>
                    </div>
                )}

                {headingType == 1 && formik.values.switchPriceValue && (
                    <>
                        <div className="grid grid-cols-4 justify-start items-center mt-4">
                            <label className="inline-flex items-center">
                                <input
                                    type="radio"
                                    name="priceOption"
                                    value="singlePrice"
                                    checked={formik.values.priceOption === 'singlePrice'}
                                    onChange={formik.handleChange}
                                    className="form-radio h-5 w-5 text-indigo-600"
                                />
                                <span className="ml-2">Single Price</span>
                            </label>
                            <label className="inline-flex items-center">
                                <input
                                    type="radio"
                                    name="priceOption"
                                    value="priceRange"
                                    checked={formik.values.priceOption === 'priceRange'}
                                    onChange={formik.handleChange}
                                    className="form-radio h-5 w-5 text-indigo-600"
                                />
                                <span className="ml-2">Price Range</span>
                            </label>
                        </div>
                        {formik.touched.priceOption && formik.errors.priceOption && (
                            <div className="text-red-500 text-sm mt-1">{formik.errors.priceOption}</div>
                        )}
                        <div className="mt-8 grid grid-cols-2 gap-5">
                            <div className="flex flex-col">
                                <label className="text-sm font-medium text-gray-900">
                                    Price Type*
                                </label>
                                <select
                                    name="priceType"
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    value={formik.values.priceType}
                                    className="mt-1 block w-full py-2 px-3 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                >
                                    <option value="">Select Price Type</option>
                                    <option value="fixed">Fixed</option>
                                    <option value="negotiable">Negotiable</option>
                                </select>
                                {formik.touched.priceType && formik.errors.priceType && (
                                    <div className="text-red-500 text-sm mt-1">{formik.errors.priceType}</div>
                                )}
                            </div>
                            <div className="flex flex-col">
                                <label className="text-sm font-medium text-gray-900">
                                    Currency*
                                </label>
                                <select
                                    name="currency"
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    value={formik.values.currency}
                                    className="mt-1 block w-full py-2 px-3 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                >
                                    <option value="">Select Currency</option>
                                    <option value="USD">USD</option>
                                    <option value="EUR">EUR</option>
                                    <option value="GBP">GBP</option>
                                </select>
                                {formik.touched.currency && formik.errors.currency && (
                                    <div className="text-red-500 text-sm mt-1">{formik.errors.currency}</div>
                                )}
                            </div>
                        </div>

                        <div className="mt-8 grid grid-cols-2 gap-5">
                            <div className="flex flex-col">
                                <label className="text-sm font-medium text-gray-900">
                                    Price*
                                </label>
                                <input
                                    name="price"
                                    type="number"
                                    placeholder="Enter Price"
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    value={formik.values.price}
                                    className="mt-1 block w-full py-2 px-3 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                />
                                {formik.touched.price && formik.errors.price && (
                                    <div className="text-red-500 text-sm mt-1">{formik.errors.price}</div>
                                )}
                            </div>
                            <div className="flex flex-col">
                                <label className="text-sm font-medium text-gray-900">
                                    Price Unit*
                                </label>
                                <select
                                    name="priceUnit"
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    value={formik.values.priceUnit}
                                    className="mt-1 block w-full py-2 px-3 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                >
                                    <option value="">Select Price Unit</option>
                                    <option value="per_item">Per Item</option>
                                    <option value="per_hour">Per Hour</option>
                                    <option value="per_day">Per Day</option>
                                </select>
                                {formik.touched.priceUnit && formik.errors.priceUnit && (
                                    <div className="text-red-500 text-sm mt-1">{formik.errors.priceUnit}</div>
                                )}
                            </div>
                        </div>
                    </>
                )}

                {headingType == 1 && (
                    <div className="mt-8 flex flex-col justify-start">
                        <label
                            htmlFor="switchAdLabelValue"
                            className="flex flex-row justify-between items-center gap-1 mb-2 text-sm font-medium text-gray-900 dark:text-gray-300"
                        >
                            <div className="flex flex-row justify-start items-center gap-1 mb-2 text-sm font-medium text-gray-900 dark:text-gray-300">
                                <span>Ad Label*</span>
                            </div>
                            <input
                                type="checkbox"
                                id="switchAdLabelValue"
                                name="switchAdLabelValue"
                                checked={formik.values.switchAdLabelValue}
                                onChange={formik.handleChange}
                                className="form-checkbox h-5 w-5 text-indigo-600"
                            />
                        </label>
                        {formik.values.switchAdLabelValue && (
                            <>
                                <div className="grid grid-cols-4 justify-start items-center mt-4">
                                    <label className="inline-flex items-center">
                                        <input
                                            type="radio"
                                            name="adLabel"
                                            value="forSale"
                                            checked={formik.values.adLabel === 'forSale'}
                                            onChange={formik.handleChange}
                                            className="form-radio h-5 w-5 text-indigo-600"
                                        />
                                        <span className="ml-2">For Sale</span>
                                    </label>
                                    <label className="inline-flex items-center">
                                        <input
                                            type="radio"
                                            name="adLabel"
                                            value="forRent"
                                            checked={formik.values.adLabel === 'forRent'}
                                            onChange={formik.handleChange}
                                            className="form-radio h-5 w-5 text-indigo-600"
                                        />
                                        <span className="ml-2">For Rent</span>
                                    </label>
                                    <label className="inline-flex items-center">
                                        <input
                                            type="radio"
                                            name="adLabel"
                                            value="wanted"
                                            checked={formik.values.adLabel === 'wanted'}
                                            onChange={formik.handleChange}
                                            className="form-radio h-5 w-5 text-indigo-600"
                                        />
                                        <span className="ml-2">Wanted</span>
                                    </label>
                                </div>
                                {formik.touched.adLabel && formik.errors.adLabel && (
                                    <div className="text-red-500 text-sm mt-1">{formik.errors.adLabel}</div>
                                )}
                            </>
                        )}
                    </div>
                )}

                {headingType == 1 && (
                    <div className="mt-8 flex flex-col justify-start">
                        <label
                            htmlFor="switchConditionValue"
                            className="flex flex-row justify-between items-center gap-1 mb-2 text-sm font-medium text-gray-900 dark:text-gray-300"
                        >
                            <div className="flex flex-row justify-start items-center gap-1 mb-2 text-sm font-medium text-gray-900 dark:text-gray-300">
                                <span>Condition*</span>
                            </div>
                            <input
                                type="checkbox"
                                id="switchConditionValue"
                                name="switchConditionValue"
                                checked={formik.values.switchConditionValue}
                                onChange={formik.handleChange}
                                className="form-checkbox h-5 w-5 text-indigo-600"
                            />
                        </label>
                        {formik.values.switchConditionValue && (
                            <>
                                <div className="grid grid-cols-4 justify-start items-center mt-4">
                                    <label className="inline-flex items-center">
                                        <input
                                            type="radio"
                                            name="condition"
                                            value="new"
                                            checked={formik.values.condition === 'new'}
                                            onChange={formik.handleChange}
                                            className="form-radio h-5 w-5 text-indigo-600"
                                        />
                                        <span className="ml-2">New</span>
                                    </label>
                                    <label className="inline-flex items-center">
                                        <input
                                            type="radio"
                                            name="condition"
                                            value="used"
                                            checked={formik.values.condition === 'used'}
                                            onChange={formik.handleChange}
                                            className="form-radio h-5 w-5 text-indigo-600"
                                        />
                                        <span className="ml-2">Used</span>
                                    </label>
                                </div>
                                {formik.touched.condition && formik.errors.condition && (
                                    <div className="text-red-500 text-sm mt-1">{formik.errors.condition}</div>
                                )}
                            </>
                        )}
                    </div>
                )}

                {headingType == 2 && (
                    <div className="mt-8 flex flex-col justify-start">
                        <label
                            htmlFor="switchBusinessLabel"
                            className="flex flex-row justify-between items-center gap-1 mb-2 text-sm font-medium text-gray-900 dark:text-gray-300"
                        >
                            <div className="flex flex-row justify-start items-center gap-1 mb-2 text-sm font-medium text-gray-900 dark:text-gray-300">
                                <span>Business Label*</span>
                            </div>
                            <input
                                type="checkbox"
                                id="switchBusinessLabel"
                                name="switchBusinessLabel"
                                checked={formik.values.switchBusinessLabel}
                                onChange={formik.handleChange}
                                className="form-checkbox h-5 w-5 text-indigo-600"
                            />
                        </label>
                        {formik.values.switchBusinessLabel && (
                            <>
                                <div className="grid grid-cols-4 justify-start items-center mt-4">
                                    <label className="inline-flex items-center">
                                        <input
                                            type="radio"
                                            name="businessLabel"
                                            value="shop"
                                            checked={formik.values.businessLabel === 'shop'}
                                            onChange={formik.handleChange}
                                            className="form-radio h-5 w-5 text-indigo-600"
                                        />
                                        <span className="ml-2">Shop/Showroom</span>
                                    </label>
                                    <label className="inline-flex items-center">
                                        <input
                                            type="radio"
                                            name="businessLabel"
                                            value="factory"
                                            checked={formik.values.businessLabel === 'factory'}
                                            onChange={formik.handleChange}
                                            className="form-radio h-5 w-5 text-indigo-600"
                                        />
                                        <span className="ml-2">Factory</span>
                                    </label>
                                    <label className="inline-flex items-center">
                                        <input
                                            type="radio"
                                            name="businessLabel"
                                            value="homeBusiness"
                                            checked={formik.values.businessLabel === 'homeBusiness'}
                                            onChange={formik.handleChange}
                                            className="form-radio h-5 w-5 text-indigo-600"
                                        />
                                        <span className="ml-2">Home Business</span>
                                    </label>
                                </div>
                                {formik.touched.businessLabel && formik.errors.businessLabel && (
                                    <div className="text-red-500 text-sm mt-1">{formik.errors.businessLabel}</div>
                                )}
                            </>
                        )}
                    </div>
                )}

                {headingType == 2 && (
                    <div className="mt-8 flex flex-col justify-start">
                        <label
                            htmlFor="switchTimeInBusiness"
                            className="flex flex-row justify-between items-center gap-1 mb-2 text-sm font-medium text-gray-900 dark:text-gray-300"
                        >
                            <div className="flex flex-row justify-start items-center gap-1 mb-2 text-sm font-medium text-gray-900 dark:text-gray-300">
                                <span>Time in Business*</span>
                            </div>
                            <input
                                type="checkbox"
                                id="switchTimeInBusiness"
                                name="switchTimeInBusiness"
                                checked={formik.values.switchTimeInBusiness}
                                onChange={formik.handleChange}
                                className="form-checkbox h-5 w-5 text-indigo-600"
                            />
                        </label>
                        {formik.values.switchTimeInBusiness && (
                            <div className="grid grid-cols-4 justify-start items-center mt-4">
                                <label className="inline-flex items-center">
                                    <input
                                        type="radio"
                                        name="timeInBusiness"
                                        value="new"
                                        checked={formik.values.timeInBusiness === 'new'}
                                        onChange={formik.handleChange}
                                        className="form-radio h-5 w-5 text-indigo-600"
                                    />
                                    <span className="ml-2">New Business</span>
                                </label>
                                <label className="inline-flex items-center">
                                    <input
                                        type="radio"
                                        name="timeInBusiness"
                                        value="old"
                                        checked={formik.values.timeInBusiness === 'old'}
                                        onChange={formik.handleChange}
                                        className="form-radio h-5 w-5 text-indigo-600"
                                    />
                                    <span className="ml-2">Old Business</span>
                                </label>
                            </div>
                        )}
                    </div>
                )}

                <div className="mt-8 flex flex-col justify-start">
                    <label
                        htmlFor="switchHoursValue"
                        className="flex flex-row justify-between items-center gap-1 mb-2 text-sm font-medium text-gray-900 dark:text-gray-300"
                    >
                        <div className="flex flex-row justify-start items-center gap-1 mb-2 text-sm font-medium text-gray-900 dark:text-gray-300">
                            <span>
                                {headingType == 2 ? "Business Hours" : "Opening Hours"}
                            </span>
                        </div>
                        <input
                            type="checkbox"
                            id="switchHoursValue"
                            name="switchHoursValue"
                            checked={formik.values.switchHoursValue}
                            onChange={formik.handleChange}
                            className="form-checkbox h-5 w-5 text-indigo-600"
                        />
                    </label>
                    {formik.values.switchHoursValue && (
                        <>
                            <div className="grid grid-cols-4 justify-start items-center mt-4">
                                <label className="inline-flex items-center">
                                    <input
                                        type="radio"
                                        name="hours"
                                        value="selectedHours"
                                        checked={formik.values.hours === 'selectedHours'}
                                        onChange={formik.handleChange}
                                        className="form-radio h-5 w-5 text-indigo-600"
                                    />
                                    <span className="ml-2">Selected Hours</span>
                                </label>
                                <label className="inline-flex items-center">
                                    <input
                                        type="radio"
                                        name="hours"
                                        value="alwaysOpen"
                                        checked={formik.values.hours === 'alwaysOpen'}
                                        onChange={formik.handleChange}
                                        className="form-radio h-5 w-5 text-indigo-600"
                                    />
                                    <span className="ml-2">Always Open</span>
                                </label>
                            </div>
                            {formik.touched.hours && formik.errors.hours && (
                                <div className="text-red-500 text-sm mt-1">{formik.errors.hours}</div>
                            )}
                            {formik.values.hours === "selectedHours" && (
                                <div className="grid grid-cols-1 mt-8">
                                    {Object.keys(selectedDays).map((day) => (
                                        <div key={day} className="grid grid-cols-2 mb-4 p-3">
                                            <div>
                                                <label className="inline-flex items-center">
                                                    <input
                                                        type="checkbox"
                                                        checked={selectedDays[day as Day]}
                                                        onChange={() => handleDaySelection(day as Day)}
                                                        className="form-checkbox h-5 w-5 text-indigo-600"
                                                    />
                                                    <span className="ml-2">{day}</span>
                                                </label>
                                            </div>
                                            <div className="flex items-center gap-4">
                                                <div className="flex gap-2 border rounded px-6 py-2">
                                                    <select
                                                        name={`selectedHours.${day}.open`}
                                                        onChange={formik.handleChange}
                                                        value={formik.values.selectedHours[day as Day]?.open || ''}
                                                        className="px-2 mr-2"
                                                    >
                                                        {times.map((time) => (
                                                            <option key={time} value={time}>
                                                                {time}
                                                            </option>
                                                        ))}
                                                    </select>
                                                    <select
                                                        name={`selectedHours.${day}.openPeriod`}
                                                        onChange={formik.handleChange}
                                                        value={formik.values.selectedHours[day as Day]?.openPeriod || ''}
                                                        className="border-l-2 px-2 mr-2"
                                                    >
                                                        {periods.map((period) => (
                                                            <option key={period} value={period}>
                                                                {period}
                                                            </option>
                                                        ))}
                                                    </select>
                                                </div>
                                                <span>to</span>
                                                <div className="flex gap-2 border rounded px-6 py-2">
                                                    <select
                                                        name={`selectedHours.${day}.close`}
                                                        onChange={formik.handleChange}
                                                        value={formik.values.selectedHours[day as Day]?.close || ''}
                                                        className="px-2 ml-2"
                                                    >
                                                        {times.map((time) => (
                                                            <option key={time} value={time}>
                                                                {time}
                                                            </option>
                                                        ))}
                                                    </select>
                                                    <select
                                                        name={`selectedHours.${day}.closePeriod`}
                                                        onChange={formik.handleChange}
                                                        value={formik.values.selectedHours[day as Day]?.closePeriod || ''}
                                                        className="border-l-2 px-2 ml-2"
                                                    >
                                                        {periods.map((period) => (
                                                            <option key={period} value={period}>
                                                                {period}
                                                            </option>
                                                        ))}
                                                    </select>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </>
                    )}
                </div>

                <div className="flex justify-start">
                    <button
                        type="submit"
                        className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    >
                        Update
                    </button>
                </div>
            </form>
        </div>
    )
}

export default EditAdModal

