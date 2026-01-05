// Replaces Professional with DB-aligned Technician type
export interface Technician {
    id: string;
    name: string;
    phone: string;
    email?: string;
    employee_id?: string;
    active: boolean; // This maps to 'active' column, we also added 'is_active' in migration which might be redundant. Let's assume 'active' or 'is_active'.
    is_active?: boolean;
    photo_url?: string;
    aadhaar_number?: string;
    address?: string;
    status: 'AVAILABLE' | 'BUSY' | 'OFFLINE';
    joined_date?: string;
    created_at?: string;
    rating?: number;
    skills?: string[];
    commission_percentage?: number;
    fixed_rates?: Record<string, number>;
    payout_mode: 'PERCENTAGE' | 'FIXED';
}

export interface TechnicianServiceRate {
    id: string;
    technician_id: string;
    service_name: string;
    rate: number;
    created_at?: string;
}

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
    updated_at?: string;
}


export interface UserProfile {
    id: string;
    full_name: string;
    phone_number: string;
    avatar_url?: string;
    created_at?: string;
    updated_at?: string;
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
    job_id: string;
    job_code: string;
    customer_id: string;
    customer_name: string;
    customer_phone: string;
    customer_email?: string;
    customer_address: string;
    landmark?: string;
    booking_date: string;
    slot_date?: string;
    slot_time?: string;
    time_slot: string;
    status: 'BOOKED' | 'ASSIGNED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
    service_type?: string;
    job_start_code?: string;
    estimated_price?: number;
    total_amount: number;
    service_items: any[];
    professional_id?: string;
    professional_name?: string;
    technician_id?: string;
    special_instructions?: string;
    payment_method: string;
    subtotal: number;
    service_fee: number;
    gst_amount: number;
    created_at: string;
    updated_at: string;
    user_id?: string;
    actual_diagnosis?: string;
    is_pickup?: boolean;
    laptop_model?: string;
    laptop_serial?: string;
    pickup_notes?: string;
    pickup_reason?: string;
    pickup_signature?: string;
    pickup_photo_url?: string;
    digital_signature?: string;
    finalized_at?: string;
    finalized_by_admin?: string;
}

export interface ActivityLog {
    id: string;
    booking_id: string;
    action_type: 'CREATED' | 'UPDATED' | 'ASSIGNED' | 'COMPLETED';
    description: string;
    metadata?: any;
    created_at: string;
}

export interface RateCard {
    id: string;
    category: string;
    job_title: string;
    description?: string;
    customer_price: number;
    technician_rate: number;
    is_active_customer: boolean;
    is_active_technician: boolean;
    created_at?: string;
}

export interface SystemSetting {
    key: string;
    value: any;
    label: string;
    description: string;
    updated_at: string;
}

export interface InventoryItem {
    id: string;
    name: string;
    description?: string;
    sku?: string;
    category?: string;
    stock_quantity: number;
    unit_price: number;
    created_at?: string;
    updated_at?: string;
}

export interface BookingPart {
    id: string;
    booking_id: string;
    part_id: string;
    quantity: number;
    unit_price: number;
    cost_price?: number;
    total_price: number;
    created_at?: string;
    part?: InventoryItem;
    name_override?: string;
    is_custom_service?: boolean;
}

export interface BookingComment {
    id: string;
    booking_id: string;
    admin_id: string;
    comment: string;
    created_at: string;
}
