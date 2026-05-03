export interface InterPageAPI {
    page: string;
    section: string;
}


export interface Ad {
    id: number;
    user_id: number;
    title: string;
    label: string;
    description: string;
    price?: number;
    price_type?: number;
    image: string;
    location_url: string;
    video?: string;
    tags: string;
    rating_avg: number;
    rating_count: number;
    views: number;
    status: number;
    is_feature: number;
    created_at: string;
    category_name: string;
    state: string;
    likes: number;
    city: string;
    country: string
}
export interface Banner {
    name?: string;
    description?: string;
    image?: string;
    url?: string;
    url_2?: string;
    button_1_text?: string;
    button_2_text?: string;
}

export interface Business {
    id: number;
    user_id: number;
    name: string;
    description: string;
    // price?: number;
    // price_type?: number;
    logo: string;
    location_url: string;
    // video?: string;
    tags: string;
    rating_avg: number;
    rating_count: number;
    website: string | null;
    views: number;
    status: number;
    is_feature: number;
    created_at: string;
    category_name: string;
    country_name: string;
    state_name: string;
    city_name: string;
}

export interface Category {
    id: number,
    name: string,
    image: string,
}

export interface Location {
    id: number,
    location_id: number,
    related_location: { name: string },
    image: string,
}

export interface Blog {
    id: number,
    slug: string,
    short_description: string,
    category_name: string,
    author_name: string,
    title: string,
    read_time: number,
    views: number,
    image: string,
    created_at: string,
}

export interface BlogCardsProps {
    blogData: Blog;
}


export interface Testimonial {
    id: number;
    image: string;
    name: string;
    title: string;
    rating: number;
    designation: string;
    description: string;
}

export interface DayHours {
    open: string;
    openPeriod: "AM" | "PM";
    close: string;
    closePeriod: "AM" | "PM";
}

export interface SelectedHours {
    Monday: DayHours;
    Tuesday: DayHours;
    Wednesday: DayHours;
    Thursday: DayHours;
    Friday: DayHours;
    Saturday: DayHours;
    Sunday: DayHours;
}


