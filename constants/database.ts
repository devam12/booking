/**
 * RAW DATABASE TABLES (Converted from assignment documentation)
 */

export const USERS = [
    { id: 'mentor_01', role: 'MENTOR', name: 'Dr. Sarah Chen', specialty: 'Computer Science', timezone: 'EST (UTC-5)', avatar: 'https://i.pravatar.cc/150?u=mentor_01' },
    { id: 'mentor_02', role: 'MENTOR', name: 'Anita Sharma', specialty: 'Programming', timezone: 'Asia/Kolkata', avatar: 'https://i.pravatar.cc/150?u=mentor_02' },
    { id: 'mentor_03', role: 'MENTOR', name: 'Lucas Ferreira', specialty: 'Design Systems', timezone: 'Brazil/Sao_Paulo', avatar: 'https://i.pravatar.cc/150?u=mentor_03' },
    { id: 'mentee_01', role: 'MENTEE', name: 'Rahul Verma', timezone: 'Asia/Kolkata' },
];

export const WEEKLY_AVAILABILITY = [
    // Dr. Sarah Chen's availability based on the screenshot
    { mentor_id: 'mentor_01', day: 'MONDAY', start: '09:00', end: '10:00' },
    { mentor_id: 'mentor_01', day: 'MONDAY', start: '10:00', end: '11:00' },
    { mentor_id: 'mentor_01', day: 'MONDAY', start: '14:00', end: '15:00' },
    { mentor_id: 'mentor_01', day: 'TUESDAY', start: '09:00', end: '10:00' },
    { mentor_id: 'mentor_01', day: 'TUESDAY', start: '11:00', end: '12:00' },
    // Wednesday is specifically noted as "No slots" in the image
    { mentor_id: 'mentor_01', day: 'THURSDAY', start: '13:00', end: '14:00' },
    { mentor_id: 'mentor_01', day: 'THURSDAY', start: '15:00', end: '16:00' },
    { mentor_id: 'mentor_01', day: 'THURSDAY', start: '16:00', end: '17:00' },
    { mentor_id: 'mentor_01', day: 'FRIDAY', start: '10:00', end: '11:00' },
    { mentor_id: 'mentor_01', day: 'FRIDAY', start: '11:00', end: '12:00' },

    // Other mentors
    { mentor_id: 'mentor_02', day: 'MONDAY', start: '14:00', end: '15:00' },
    { mentor_id: 'mentor_02', day: 'WEDNESDAY', start: '10:00', end: '11:00' },
];

export const BOOKINGS = [
    { id: 'booking_01', mentor_id: 'mentor_02', mentee_id: 'mentee_01', start: '2025-01-10T14:00+05:30', end: '2025-01-10T15:00+05:30', status: 'CONFIRMED' },
];

export const DRAFT_BOOKINGS = [];

export const AVAILABILITY_OVERRIDES = [
    // Block Wednesday specifically to match the image
    { mentor_id: 'mentor_01', date: '2025-01-08', start: '00:00', end: '23:59', reason: 'Blocked' },
];
