import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useMemo } from 'react';
import { Image, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useBooking } from '../context/BookingContext';

export default function AvailabilityScreen() {
    const router = useRouter();
    const { state, setDate, setSlot, getAvailableSlots } = useBooking();
    const mentor = state.selectedMentor;

    // Static week for the assignment demo matching the image exactly
    const weekDays = [
        { day: 'Monday', date: '2025-01-06', label: 'Jan 6' },
        { day: 'Tuesday', date: '2025-01-07', label: 'Jan 7' },
        { day: 'Wednesday', date: '2025-01-08', label: 'Jan 8' },
        { day: 'Thursday', date: '2025-01-09', label: 'Jan 9' },
        { day: 'Friday', date: '2025-01-10', label: 'Jan 10' },
    ];

    const mentorAvailability = useMemo(() => {
        if (!mentor) return [];
        return weekDays.map(wd => ({
            ...wd,
            slots: getAvailableSlots(mentor.id, wd.date)
        }));
    }, [mentor, getAvailableSlots]);

    if (!mentor) return null;

    const handleSlotSelect = (date: string, slot: any) => {
        setDate(date);
        setSlot(slot);
        router.push('/booking');
    };

    return (
        <SafeAreaView style={styles.container}>
            {/* Back Button */}
            <View style={styles.headerNav}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="chevron-back" size={24} color="#111827" />
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                {/* Header Section */}
                <View style={styles.pageHeader}>
                    <Text style={styles.title}>Mentor Availability</Text>
                    <View style={styles.mentorProfile}>
                        <View style={styles.avatarPlaceholder}>
                            {mentor.avatar ? (
                                <Image source={{ uri: mentor.avatar }} style={styles.avatar} />
                            ) : (
                                <View style={styles.avatarCircle} />
                            )}
                        </View>
                        <View>
                            <Text style={styles.mentorName}>{mentor.name}</Text>
                            <Text style={styles.mentorSpecialty}>{mentor.specialty}</Text>
                        </View>
                    </View>
                </View>

                {/* Separator */}
                <View style={styles.separator} />

                {/* Week Header */}
                <View style={styles.weekControl}>
                    <Text style={styles.weekLabel}>Week of Jan 6 - Jan 10</Text>
                    <Text style={styles.timezoneLabel}>{mentor.timezone}</Text>
                </View>

                {/* Day Cards */}
                <View style={styles.daysList}>
                    {mentorAvailability.map((dayData, index) => (
                        <View key={index} style={styles.dayCard}>
                            <View style={styles.dayHeader}>
                                <View>
                                    <Text style={styles.dayName}>{dayData.day}</Text>
                                    <Text style={styles.dayDate}>{dayData.label}</Text>
                                </View>
                                {dayData.slots.length === 0 && (
                                    <Text style={styles.noSlotsText}>No slots</Text>
                                )}
                            </View>

                            {dayData.slots.length > 0 && (
                                <View style={styles.slotsGrid}>
                                    {dayData.slots.map((slot) => (
                                        <TouchableOpacity
                                            key={slot.id}
                                            disabled={!slot.isAvailable}
                                            style={[
                                                styles.slotPill,
                                                !slot.isAvailable && styles.bookedSlotPill
                                            ]}
                                            onPress={() => handleSlotSelect(dayData.date, slot)}
                                        >
                                            <Ionicons
                                                name="time-outline"
                                                size={15}
                                                color="#4B5563"
                                                style={styles.slotIcon}
                                            />
                                            <Text style={[
                                                styles.slotText,
                                                !slot.isAvailable && styles.bookedSlotText
                                            ]}>
                                                {slot.time}
                                            </Text>
                                        </TouchableOpacity>
                                    ))}
                                </View>
                            )}
                        </View>
                    ))}
                </View>

                {/* Footer Banner */}
                <View style={styles.footerBanner}>
                    <Text style={styles.footerText}>
                        Viewing read-only schedule. Select a time slot from the booking screen to schedule a session.
                    </Text>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    headerNav: {
        paddingHorizontal: 16,
        paddingTop: 12,
    },
    backButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
    },
    scrollContent: {
        paddingBottom: 40,
    },
    pageHeader: {
        paddingHorizontal: 24,
        marginBottom: 20,
    },
    title: {
        fontSize: 18,
        fontWeight: '400',
        color: '#1F2937',
        marginBottom: 16,
    },
    mentorProfile: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },
    avatarPlaceholder: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: '#D1D5DB',
        overflow: 'hidden',
    },
    avatar: {
        width: '100%',
        height: '100%',
    },
    avatarCircle: {
        flex: 1,
        backgroundColor: '#D1D5DB',
    },
    mentorName: {
        fontSize: 18,
        fontWeight: '600',
        color: '#111827',
    },
    mentorSpecialty: {
        fontSize: 14,
        color: '#6B7280',
        marginTop: 2,
    },
    separator: {
        height: 1,
        backgroundColor: '#F3F4F6',
        marginVertical: 4,
    },
    weekControl: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 24,
        paddingVertical: 18,
    },
    weekLabel: {
        fontSize: 16,
        fontWeight: '500',
        color: '#374151',
    },
    timezoneLabel: {
        fontSize: 14,
        color: '#9CA3AF',
        fontWeight: '500',
    },
    daysList: {
        paddingHorizontal: 16,
        gap: 16,
    },
    dayCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#E5E7EB',
        padding: 20,
    },
    dayHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    dayName: {
        fontSize: 16,
        fontWeight: '500',
        color: '#111827',
        marginBottom: 2,
    },
    dayDate: {
        fontSize: 13,
        color: '#6B7280',
    },
    noSlotsText: {
        fontSize: 13,
        color: '#9CA3AF',
        fontWeight: '400',
        marginTop: 2,
    },
    slotsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
        marginTop: 12,
    },
    slotPill: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 10,
        paddingHorizontal: 14,
        borderRadius: 8,
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E5E7EB',
    },
    bookedSlotPill: {
        backgroundColor: '#F3F4F6',
        opacity: 0.6,
    },
    slotIcon: {
        marginRight: 6,
    },
    slotText: {
        fontSize: 13,
        fontWeight: '500',
        color: '#374151',
    },
    bookedSlotText: {
        textDecorationLine: 'line-through',
        color: '#9CA3AF',
    },
    footerBanner: {
        marginHorizontal: 16,
        marginTop: 20,
        padding: 18,
        backgroundColor: '#F9FAFB',
        borderRadius: 12,
    },
    footerText: {
        fontSize: 14,
        color: '#4B5563',
        lineHeight: 22,
        textAlign: 'left',
    },
});
