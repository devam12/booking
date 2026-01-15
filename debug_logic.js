
const WEEKLY_AVAILABILITY = [
    { mentor_id: 'mentor_01', day: 'MONDAY', start: '09:00', end: '10:00' },
    { mentor_id: 'mentor_01', day: 'MONDAY', start: '10:00', end: '11:00' },
    { mentor_id: 'mentor_01', day: 'MONDAY', start: '14:00', end: '15:00' },
];

const mentorId = 'mentor_01';
const dateStr = '2025-01-06';

let year, month, day;
[year, month, day] = dateStr.split('-').map(Number);
console.log('Parsed:', year, month, day);

const dateObj = new Date(year, month - 1, day);
console.log('DateObj:', dateObj.toString());

const dayNames = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];
const dayOfWeek = dayNames[dateObj.getDay()];
console.log('DayOfWeek:', dayOfWeek);

const baseSlots = WEEKLY_AVAILABILITY.filter(
    a => a.mentor_id === mentorId && a.day === dayOfWeek
);
console.log('BaseSlots:', baseSlots.length);
console.log(baseSlots);
