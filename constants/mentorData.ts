export interface TimeSlot {
    id: string;
    time: string;
    isAvailable: boolean;
}

export interface DayAvailability {
    day: string;
    date: string;
    slots: TimeSlot[];
}

export interface Mentor {
    id: string;
    name: string;
    specialty: string;
    avatar: string;
    availability: DayAvailability[];
}

export const MENTOR_DATA: Mentor = {
    id: 'mentor-1',
    name: 'Dr. Sarah Chen',
    specialty: 'Computer Science',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
    availability: [
        {
            day: 'Monday',
            date: 'Jan 6',
            slots: [
                { id: 'm1', time: '09:00 AM', isAvailable: true },
                { id: 'm2', time: '10:00 AM', isAvailable: true },
                { id: 'm3', time: '02:00 PM', isAvailable: true },
            ],
        },
        {
            day: 'Tuesday',
            date: 'Jan 7',
            slots: [
                { id: 't1', time: '09:00 AM', isAvailable: true },
                { id: 't2', time: '11:00 AM', isAvailable: true },
            ],
        },
        {
            day: 'Wednesday',
            date: 'Jan 8',
            slots: [], // No slots
        },
        {
            day: 'Thursday',
            date: 'Jan 9',
            slots: [
                { id: 'th1', time: '01:00 PM', isAvailable: true },
                { id: 'th2', time: '03:00 PM', isAvailable: true },
                { id: 'th3', time: '04:00 PM', isAvailable: true },
            ],
        },
        {
            day: 'Friday',
            date: 'Jan 10',
            slots: [
                { id: 'f1', time: '10:00 AM', isAvailable: true },
                { id: 'f2', time: '11:00 AM', isAvailable: true },
            ],
        },
    ],
};
