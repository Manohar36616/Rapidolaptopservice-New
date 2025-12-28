export interface Professional {
    id: string;
    name: string;
    rating: number;
    reviews: number;
    experience: string;
    expertise: string[];
    image: string;
    is_available: boolean;
    distance: string;
    created_at?: string;
}

export interface UserProfile {
    id: string;
    full_name: string;
    phone_number: string;
    avatar_url?: string;
    created_at?: string;
}

export interface UserAddress {
    id: string;
    user_id: string;
    address_line: string;
    landmark?: string;
    label: string;
    is_default: boolean;
    created_at?: string;
}

export interface UserRole {
    id: string;
    user_id: string;
    role: 'customer' | 'technician' | 'admin';
    created_at?: string;
}

export interface LoyaltyPoints {
    user_id: string;
    points: number;
    tier: 'Bronze' | 'Silver' | 'Gold' | 'Platinum';
    updated_at?: string;
}

export interface Booking {
    id: string;
    job_code: string;
    customer_name: string;
    booking_date: string;
    time_slot: string;
    status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
    total_amount: number;
    service_items: any[];
    professional_name?: string;
}
