export interface TimeSlot {
    id: string;
    time: string;
    isAvailable: boolean;
}

export interface DayAvailability {
    day: string;
    date: string; // Format e.g. "Jan 6"
    slots: TimeSlot[];
}

export interface Mentor {
    id: string;
    name: string;
    specialty: string;
    avatar: string;
    timezone: string;
    availability: DayAvailability[];
}

export interface UserDetails {
    name: string;
    email: string;
}

export interface BookingState {
    selectedMentor: Mentor | null;
    selectedDate: string | null;
    selectedSlot: TimeSlot | null;
    userDetails: UserDetails;
    isConflict: boolean;
}
