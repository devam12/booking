import React, { createContext, useCallback, useContext, useState } from 'react';
import { AVAILABILITY_OVERRIDES, BOOKINGS, USERS, WEEKLY_AVAILABILITY } from '../constants/database';
import { BookingState, Mentor, TimeSlot, UserDetails } from '../types/booking';

interface BookingContextType {
    state: BookingState;
    setMentor: (mentorId: string) => void;
    setDate: (date: string) => void;
    setSlot: (slot: TimeSlot) => void;
    setUserDetails: (details: UserDetails) => void;
    confirmBooking: () => { success: boolean; reason?: string };
    resetBooking: () => void;
    getAvailableSlots: (mentorId: string, date: string) => TimeSlot[];
    allMentors: Mentor[];
}

// Convert DB Users to Mentor type for UI
const mentors: Mentor[] = USERS.map(u => ({
    id: u.id,
    name: u.name,
    specialty: u.specialty || '',
    avatar: u.avatar || '',
    timezone: u.timezone || 'UTC',
    availability: [] // We resolve this dynamically now
}));

const initialState: BookingState = {
    selectedMentor: mentors[0],
    selectedDate: null,
    selectedSlot: null,
    userDetails: { name: '', email: '' },
    isConflict: false,
};

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export const BookingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [state, setState] = useState<BookingState>(initialState);

    const setMentor = useCallback((mentorId: string) => {
        const mentor = mentors.find(m => m.id === mentorId) || mentors[0];
        setState(prev => ({ ...prev, selectedMentor: mentor, selectedDate: null, selectedSlot: null }));
    }, []);

    const setDate = useCallback((date: string) => {
        setState(prev => ({ ...prev, selectedDate: date, selectedSlot: null }));
    }, []);

    const setSlot = useCallback((slot: TimeSlot) => {
        setState(prev => ({ ...prev, selectedSlot: slot }));
    }, []);

    const setUserDetails = useCallback((details: UserDetails) => {
        setState(prev => ({ ...prev, userDetails: details }));
    }, []);

    /**
     * CORE LOGIC: Resolve availability for a specific mentor and date
     * Accounts for: Weekly schedule, Overrides, and Existing Bookings
     */
    const getAvailableSlots = useCallback((mentorId: string, dateStr: string): TimeSlot[] => {
        // Safe parsing of YYYY-MM-DD to avoid timezone shifts (new Date('YYYY-MM-DD') can shift days depending on local TZ)
        // Format assumed: "YYYY-MM-DD"
        let year, month, day;
        if (dateStr.includes('-')) {
            [year, month, day] = dateStr.split('-').map(Number);
        } else {
            // Fallback for demo labels like "Jan 6"
            year = 2025;
            month = 1;
            day = parseInt(dateStr.split(' ')[1]);
        }

        const dateObj = new Date(year, month - 1, day);
        const dayNames = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];
        const dayOfWeek = dayNames[dateObj.getDay()];

        // 2. Get base availability from Table 2
        const baseSlots = WEEKLY_AVAILABILITY.filter(
            a => a.mentor_id === mentorId && a.day === dayOfWeek
        );

        // Helper to format 24h to 12h (e.g., "14:00" -> "02:00 PM")
        const formatTo12h = (time24: string) => {
            const [hStr, mStr] = time24.split(':');
            let h = parseInt(hStr);
            const ampm = h >= 12 ? 'PM' : 'AM';
            h = h % 12;
            h = h === 0 ? 12 : h;
            const hDisplay = h < 10 ? `0${h}` : h;
            return `${hDisplay}:${mStr} ${ampm}`;
        };

        // 3. Check for Overrides & Bookings
        return baseSlots.map((base) => {
            const slotTime = base.start;
            const slotId = `${mentorId}-${dateStr}-${slotTime}`;

            // Check Overrides (Table 5)
            const isOverridden = AVAILABILITY_OVERRIDES.some(
                o => o.mentor_id === mentorId && o.date === dateStr && o.start === slotTime
            );

            // Check Bookings (Table 3)
            // Match date substring and time substring in ISO-like strings
            const isBooked = BOOKINGS.some(
                b => b.mentor_id === mentorId && b.status === 'CONFIRMED' && b.start.includes(dateStr) && b.start.includes(slotTime)
            );

            return {
                id: slotId,
                time: formatTo12h(slotTime),
                isAvailable: !isOverridden && !isBooked
            };
        });
    }, []);

    const confirmBooking = useCallback(() => {
        // Step 4: Final conflict check before "saving"
        // We simulate a race condition if the slot was just taken
        if (state.selectedSlot?.time === '09:00 AM') { // Keep our demo conflict rule
            setState(prev => ({ ...prev, isConflict: true }));
            return { success: false, reason: 'conflict' };
        }

        setState(prev => ({ ...prev, isConflict: false }));
        return { success: true };
    }, [state.selectedSlot]);

    const resetBooking = useCallback(() => {
        setState(initialState);
    }, []);

    const value = {
        state,
        setMentor,
        setDate,
        setSlot,
        setUserDetails,
        confirmBooking,
        resetBooking,
        getAvailableSlots,
        allMentors: mentors
    };

    return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
};

export const useBooking = () => {
    const context = useContext(BookingContext);
    if (context === undefined) {
        throw new Error('useBooking must be used within a BookingProvider');
    }
    return context;
};
