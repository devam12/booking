import { useCallback, useState } from 'react';

export interface Booking {
    id: string;
    mentorId: string;
    slotId: string;
    time: string;
    day: string;
    date: string;
    status: 'confirmed' | 'rescheduled' | 'cancelled';
}

export const useBookingLogic = () => {
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [currentBooking, setCurrentBooking] = useState<Partial<Booking> | null>(null);

    const selectSlot = useCallback((slot: Partial<Booking>) => {
        setCurrentBooking(slot);
    }, []);

    const confirmBooking = useCallback((bookingData: Booking) => {
        // Check for overlap / conflict logic
        const hasConflict = bookings.some(
            (b) => b.date === bookingData.date && b.time === bookingData.time
        );

        if (hasConflict) {
            return { success: false, reason: 'conflict' };
        }

        setBookings((prev) => [...prev, bookingData]);
        return { success: true };
    }, [bookings]);

    return {
        bookings,
        currentBooking,
        selectSlot,
        confirmBooking,
    };
};
