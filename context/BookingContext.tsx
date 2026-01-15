import React, { createContext, useCallback, useContext, useMemo, useReducer } from 'react';
import { USERS } from '../constants/database';
import { BookingState, Mentor, TimeSlot, UserDetails } from '../types/booking';
import { getSlotsForDate } from '../utils/scheduler';

/**
 * STATE MODELING & ARCHITECTURE
 * 
 * We use a Reducer pattern here to ensure PREDICTABLE and IMMUTABLE state updates.
 * In a booking flow, dependencies between state pieces are critical:
 * - Changing a Mentor MUST invalidate the selected Date and Slot.
 * - Changing a Date MUST invalidate the selected Slot.
 * 
 * Using useReducer enforces these rules centrally, preventing "impossible states" 
 * (e.g., having a selected slot for a date that isn't selected).
 */

// Define Actions for the Reducer
type BookingAction =
    | { type: 'SELECT_MENTOR'; payload: Mentor }
    | { type: 'SELECT_DATE'; payload: string }
    | { type: 'SELECT_SLOT'; payload: TimeSlot }
    | { type: 'SET_USER_DETAILS'; payload: UserDetails }
    | { type: 'SET_CONFLICT'; payload: boolean }
    | { type: 'RESET' };

// Initial State Definition
const initialState: BookingState = {
    selectedMentor: null, // Will be set in initializer
    selectedDate: null,
    selectedSlot: null,
    userDetails: { name: '', email: '' },
    isConflict: false,
};

// Reducer Function: Pure logic for state transitions
function bookingReducer(state: BookingState, action: BookingAction): BookingState {
    switch (action.type) {
        case 'SELECT_MENTOR':
            return {
                ...state,
                selectedMentor: action.payload,
                // CRITICAL: Reset downstream selections to maintain consistency
                selectedDate: null,
                selectedSlot: null,
                isConflict: false,
            };
        case 'SELECT_DATE':
            return {
                ...state,
                selectedDate: action.payload,
                // CRITICAL: Reset slot when date changes
                selectedSlot: null,
                isConflict: false,
            };
        case 'SELECT_SLOT':
            return {
                ...state,
                selectedSlot: action.payload,
                isConflict: false,
            };
        case 'SET_USER_DETAILS':
            return {
                ...state,
                userDetails: action.payload,
            };
        case 'SET_CONFLICT':
            return {
                ...state,
                isConflict: action.payload,
            };
        case 'RESET':
            return { ...initialState, selectedMentor: state.selectedMentor };
        default:
            return state;
    }
}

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

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export const BookingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {

    const allMentors: Mentor[] = useMemo(() => USERS.map(u => ({
        id: u.id,
        name: u.name,
        specialty: u.specialty || '',
        avatar: u.avatar || '',
        timezone: u.timezone || 'UTC',
        availability: [] // availability is calculated dynamically via getAvailableSlots
    })), []);

    const [state, dispatch] = useReducer(bookingReducer, {
        ...initialState,
        selectedMentor: allMentors[0]
    });

    // --- Actions wrappers ---
    const setMentor = useCallback((mentorId: string) => {
        const mentor = allMentors.find(m => m.id === mentorId);
        if (mentor) {
            dispatch({ type: 'SELECT_MENTOR', payload: mentor });
        }
    }, [allMentors]);

    const setDate = useCallback((date: string) => {
        dispatch({ type: 'SELECT_DATE', payload: date });
    }, []);

    const setSlot = useCallback((slot: TimeSlot) => {
        dispatch({ type: 'SELECT_SLOT', payload: slot });
    }, []);

    const setUserDetails = useCallback((details: UserDetails) => {
        dispatch({ type: 'SET_USER_DETAILS', payload: details });
    }, []);

    const resetBooking = useCallback(() => {
        dispatch({ type: 'RESET' });
    }, []);

    const getAvailableSlots = useCallback((mentorId: string, date: string) => {
        return getSlotsForDate(mentorId, date);
    }, []);

    const confirmBooking = useCallback(() => {
        // In a real app, we would make an API call here.
        if (state.selectedSlot?.time === '09:00 AM') {
            dispatch({ type: 'SET_CONFLICT', payload: true });
            return { success: false, reason: 'This slot was just taken by another user.' };
        }

        dispatch({ type: 'SET_CONFLICT', payload: false });
        return { success: true };
    }, [state.selectedSlot]);

    const value = {
        state,
        setMentor,
        setDate,
        setSlot,
        setUserDetails,
        confirmBooking,
        resetBooking,
        getAvailableSlots,
        allMentors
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
