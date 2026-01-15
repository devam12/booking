import { AVAILABILITY_OVERRIDES, BOOKINGS, WEEKLY_AVAILABILITY } from '../constants/database';
import { TimeSlot } from '../types/booking';

/**
 * scheduler.ts
 * 
 * This file contains the core "Calendar Reasoning" logic.
 * By extracting this into a pure function, we make it testable and isolated from React state.
 * 
 * LOGIC FLOW:
 * 1. Base Strategy: Get generic weekly availability for the given Day of Week (e.g., MONDAY).
 * 2. Exclude Strategy: Remove slots that are blocked by "Overrides" (specific dates blocked by mentor).
 * 3. Exclude Strategy: Remove slots that are already "Booked" (confirmed bookings).
 * 
 * TIMEZONE ASSUMPTION:
 * - The 'dateStr' provided is assumed to be the date in the Mentor's timezone.
 * - The output times are in the Mentor's timezone.
 * - Current application renders these times directly.
 */

export const getSlotsForDate = (mentorId: string, dateStr: string): TimeSlot[] => {
    // 1. Parse the input date We treat the dateStr 'YYYY-MM-DD' as a local calendar date to avoid UTC shifts
    const [year, month, day] = dateStr.split('-').map(Number);
    const dateObj = new Date(year, month - 1, day);

    // Safety check for invalid date
    if (isNaN(dateObj.getTime())) {
        console.error(`Invalid date string provided: ${dateStr}`);
        return [];
    }

    const dayNames = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];
    const dayOfWeek = dayNames[dateObj.getDay()];

    // 2. Fetch Base Weekly Availability
    const baseSlots = WEEKLY_AVAILABILITY.filter(
        rule => rule.mentor_id === mentorId && rule.day === dayOfWeek
    );

    // Helper: Convert 24h string to 12h for display
    const formatTo12h = (time24: string) => {
        const [hStr, mStr] = time24.split(':');
        let h = parseInt(hStr);
        const ampm = h >= 12 ? 'PM' : 'AM';
        h = h % 12;
        h = h === 0 ? 12 : h;
        const hDisplay = h < 10 ? `0${h}` : h;
        return `${hDisplay}:${mStr} ${ampm}`;
    };

    // 3. Process each slot through our filters (Overrides, Bookings)
    return baseSlots.map((slot) => {
        const slotTime = slot.start; // "HH:MM" 24h format
        // Unique ID for React lists: mentor-date-time
        const slotId = `${mentorId}-${dateStr}-${slotTime}`;

        // CHECK 1: Is there a specific override for this date?
        // Overrides in database have 'date' and 'start'.
        // We use Range Overlap logic for robust calendar reasoning.
        // Overlap Condition: (StartA < EndB) && (EndA > StartB)
        // Note: Lexicographical comparison works for "HH:MM" 24h format.
        const isBlockedByOverride = AVAILABILITY_OVERRIDES.some(override => {
            if (override.mentor_id !== mentorId) return false;
            // Precise Date Match
            if (override.date !== dateStr) return false;

            // Full Day Block Optimization
            // (technically covered by overlap logic, but fast path)
            if (override.start === '00:00' && override.end === '23:59') return true;

            // Range Overlap Check
            // Does the Override interval overlap with the Slot interval?
            // Slot: [slot.start, slot.end)
            // Override: [override.start, override.end)
            return (override.start < slot.end) && (override.end > slot.start);
        });

        // CHECK 2: Is there a confirmed booking?
        // BOOKINGS use ISO strings. We need to match the date and time.
        // TRADEOFF: We use string matching against the ISO timestamp for simplicity given the current dataset constraints.
        // A more robust solution would parse both to Luxon/Date objects in the same Timezone.
        // Current Assumption: The ISO string contains the local date/time patterns (e.g. "2025-01-10" and "14:00")
        const isBooked = BOOKINGS.some(booking => {
            if (booking.mentor_id !== mentorId) return false;
            if (booking.status !== 'CONFIRMED') return false;

            return booking.start.includes(dateStr) && booking.start.includes(slotTime);
        });

        const isAvailable = !isBlockedByOverride && !isBooked;

        return {
            id: slotId,
            time: formatTo12h(slotTime),
            isAvailable
        };
    });
};
