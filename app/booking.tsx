import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { Image, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useBooking } from '../context/BookingContext';

export default function BookingScreen() {
    const router = useRouter();
    const { state, setDate, setSlot, confirmBooking, getAvailableSlots } = useBooking();
    const [activeStep, setActiveStep] = useState(state.selectedSlot ? 2 : 1);

    const mentor = state.selectedMentor;
    if (!mentor) return null;

    // Static week for the assignment demo matching the exact screenshot
    const weekDays = [
        { day: 'Mon', date: '2025-01-06', label: 'Jan 6' },
        { day: 'Tue', date: '2025-01-07', label: 'Jan 7' },
        { day: 'Wed', date: '2025-01-08', label: 'Jan 8' },
        { day: 'Thu', date: '2025-01-09', label: 'Jan 9' },
        { day: 'Fri', date: '2025-01-10', label: 'Jan 10' },
    ];

    // Resolve slots for the current selected date
    const availableSlotsForDate = useMemo(() => {
        if (!state.selectedDate || !mentor) return [];
        return getAvailableSlots(mentor.id, state.selectedDate);
    }, [state.selectedDate, mentor, getAvailableSlots]);

    const handleConfirm = () => {
        const result = confirmBooking();
        if (result.success) {
            router.push('/confirmation');
        } else {
            router.push('/reschedule');
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            {/* Header Navigation */}
            <View style={styles.headerNav}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="chevron-back" size={24} color="#000" />
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                {/* Mentor Profile Section */}
                <View style={styles.headerSection}>
                    <Text style={styles.headerLabel}>Book a Session</Text>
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
                            <Text style={styles.sessionDuration}>60 min session</Text>
                        </View>
                    </View>
                </View>

                {/* Separator Line */}
                <View style={styles.separator} />

                {/* Step Indicator */}
                <View style={styles.stepIndicatorContainer}>
                    <View style={styles.stepContainer}>
                        <View style={[styles.stepCircle, activeStep >= 1 ? styles.activeStepCircle : null]}>
                            <Text style={activeStep >= 1 ? styles.activeStepText : styles.inactiveStepText}>1</Text>
                        </View>
                        <Text style={styles.stepLabel}>Date</Text>
                    </View>
                    <View style={styles.stepLine} />
                    <View style={styles.stepContainer}>
                        <View style={[styles.stepCircle, activeStep >= 2 ? styles.activeStepCircle : null]}>
                            <Text style={activeStep >= 2 ? styles.activeStepText : styles.inactiveStepText}>2</Text>
                        </View>
                        <Text style={styles.stepLabel}>Time</Text>
                    </View>
                </View>

                {/* Step 1: Select Date */}
                {activeStep === 1 && (
                    <View style={styles.selectionSection}>
                        <View style={styles.sectionTitleRow}>
                            <Ionicons name="calendar-outline" size={20} color="#374151" />
                            <Text style={styles.sectionTitle}>Select Date</Text>
                        </View>

                        <View style={styles.dateGrid}>
                            {weekDays.map((wd, index) => {
                                const isSelected = state.selectedDate === wd.date;
                                // We check if there are ANY slots for this day to enable/disable
                                const dailySlots = getAvailableSlots(mentor.id, wd.date);
                                const hasAvailableSlots = dailySlots.some(s => s.isAvailable);

                                return (
                                    <TouchableOpacity
                                        key={index}
                                        disabled={!hasAvailableSlots}
                                        onPress={() => setDate(wd.date)}
                                        style={[
                                            styles.dateCard,
                                            !hasAvailableSlots && styles.disabledDateCard,
                                            isSelected && styles.selectedDateCard
                                        ]}
                                    >
                                        <Text style={[styles.dayText, !hasAvailableSlots && styles.disabledText, isSelected && styles.selectedText]}>
                                            {wd.day}
                                        </Text>
                                        <Text style={[styles.dateText, !hasAvailableSlots && styles.disabledText, isSelected && styles.selectedText]}>
                                            {wd.label}
                                        </Text>
                                    </TouchableOpacity>
                                );
                            })}
                        </View>

                        <View style={styles.timezoneBanner}>
                            <Text style={styles.timezoneText}>Timezone: {mentor.timezone || 'EST (UTC-5)'}</Text>
                        </View>
                    </View>
                )}

                {/* Step 2: Select Time */}
                {activeStep === 2 && (
                    <View style={styles.selectionSection}>
                        <View style={styles.sectionTitleRow}>
                            <TouchableOpacity onPress={() => setActiveStep(1)} style={styles.backToDate}>
                                <Ionicons name="arrow-back" size={18} color="#9810FA" />
                                <Text style={styles.backToDateText}>{state.selectedDate}</Text>
                            </TouchableOpacity>
                            <Text style={styles.sectionTitle}>Select Time Slot</Text>
                        </View>

                        <View style={styles.timeGrid}>
                            {availableSlotsForDate.map((slot) => {
                                const isSelected = state.selectedSlot?.id === slot.id;
                                return (
                                    <TouchableOpacity
                                        key={slot.id}
                                        disabled={!slot.isAvailable}
                                        onPress={() => setSlot(slot)}
                                        style={[
                                            styles.timeSlotCard,
                                            isSelected && styles.selectedTimeCard,
                                            !slot.isAvailable && styles.disabledTimeCard
                                        ]}
                                    >
                                        <Text style={[
                                            styles.timeSlotText,
                                            isSelected && styles.selectedTimeText,
                                            !slot.isAvailable && styles.disabledTimeText
                                        ]}>
                                            {slot.time}
                                        </Text>
                                    </TouchableOpacity>
                                );
                            })}
                            {availableSlotsForDate.filter(s => s.isAvailable).length === 0 && (
                                <View style={styles.emptyStateContainer}>
                                    <View style={styles.iconCircle}>
                                        <Ionicons name="calendar-outline" size={32} color="#9CA3AF" />
                                        <View style={styles.crossIcon}>
                                            <Ionicons name="close" size={12} color="#9CA3AF" />
                                        </View>
                                    </View>
                                    <Text style={styles.emptyTitle}>No slots available</Text>
                                    <Text style={styles.emptyDesc}>
                                        All slots on this date are fully booked. Please select another date.
                                    </Text>
                                </View>
                            )}
                        </View>
                    </View>
                )}
            </ScrollView>

            <View style={styles.footer}>
                <TouchableOpacity
                    style={[styles.confirmButton, (!state.selectedDate || !state.selectedSlot) && styles.disabledButton]}
                    disabled={!state.selectedDate || !state.selectedSlot}
                    onPress={handleConfirm}
                >
                    <Text style={[styles.confirmButtonText, (!state.selectedDate || !state.selectedSlot) && styles.disabledButtonText]}>
                        Confirm Booking
                    </Text>
                </TouchableOpacity>
            </View>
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
    headerSection: {
        paddingHorizontal: 24,
        marginBottom: 20,
    },
    headerLabel: {
        fontSize: 18,
        fontWeight: '400',
        color: '#111827',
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
    sessionDuration: {
        fontSize: 14,
        color: '#6B7280',
        marginTop: 4,
    },
    separator: {
        height: 1,
        backgroundColor: '#F3F4F6',
        marginBottom: 20,
    },
    stepIndicatorContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 24,
        marginBottom: 32,
    },
    stepContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    stepCircle: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: '#E5E7EB',
        justifyContent: 'center',
        alignItems: 'center',
    },
    activeStepCircle: {
        backgroundColor: '#D1D5DB',
    },
    activeStepText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#6B7280',
    },
    inactiveStepText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#9CA3AF',
    },
    stepLabel: {
        fontSize: 16,
        color: '#4B5563',
        fontWeight: '400',
    },
    stepLine: {
        flex: 1,
        height: 1,
        backgroundColor: '#E5E7EB',
        marginHorizontal: 16,
    },
    selectionSection: {
        paddingHorizontal: 24,
    },
    sectionTitleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        marginBottom: 24,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '500',
        color: '#1F2937',
    },
    dateGrid: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 32,
    },
    dateCard: {
        width: '18.5%',
        aspectRatio: 0.85,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#E5E7EB',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
    },
    disabledDateCard: {
        backgroundColor: '#F9FAFB',
        borderColor: '#F3F4F6',
    },
    selectedDateCard: {
        borderColor: '#9810FA',
        backgroundColor: '#F9F1FF',
    },
    dayText: {
        fontSize: 14,
        color: '#4B5563',
        fontWeight: '400',
    },
    dateText: {
        fontSize: 15,
        color: '#111827',
        fontWeight: '500',
        marginTop: 6,
    },
    disabledText: {
        color: '#D1D5DB',
    },
    selectedText: {
        color: '#9810FA',
    },
    timezoneBanner: {
        padding: 18,
        backgroundColor: '#F9FAFB',
        borderRadius: 12,
    },
    timezoneText: {
        fontSize: 15,
        color: '#4B5563',
    },
    footer: {
        padding: 24,
        backgroundColor: '#FFFFFF',
    },
    confirmButton: {
        backgroundColor: '#9810FA',
        borderRadius: 12,
        paddingVertical: 18,
        alignItems: 'center',
    },
    disabledButton: {
        backgroundColor: '#E5E7EB',
    },
    confirmButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '600',
    },
    disabledButtonText: {
        color: '#9CA3AF',
    },
    // Step 2 specific
    backToDate: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        marginRight: 12,
    },
    backToDateText: {
        fontSize: 14,
        color: '#9810FA',
        fontWeight: '600',
    },
    timeGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
    },
    timeSlotCard: {
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#E5E7EB',
        backgroundColor: '#F9FAFB',
    },
    disabledTimeCard: {
        backgroundColor: '#F3F4F6',
        borderColor: '#E5E7EB',
        opacity: 0.6,
    },
    selectedTimeCard: {
        borderColor: '#9810FA',
        backgroundColor: '#F9F1FF',
    },
    timeSlotText: {
        fontSize: 14,
        color: '#374151',
        fontWeight: '500',
    },
    disabledTimeText: {
        color: '#9CA3AF',
        textDecorationLine: 'line-through',
    },
    selectedTimeText: {
        color: '#9810FA',
        fontWeight: '700',
    },
    noSlotsMsg: {
        fontSize: 14,
        color: '#EF4444',
    },
    // Empty state styles
    emptyStateContainer: {
        width: '100%',
        alignItems: 'center',
        paddingVertical: 32,
        backgroundColor: '#F9FAFB',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#F3F4F6',
    },
    iconCircle: {
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: '#FFFFFF',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
        borderWidth: 1,
        borderColor: '#E5E7EB',
        position: 'relative',
    },
    crossIcon: {
        position: 'absolute',
        bottom: 14,
        right: 14,
    },
    emptyTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#374151',
        marginBottom: 4,
    },
    emptyDesc: {
        fontSize: 14,
        color: '#6B7280',
        textAlign: 'center',
        paddingHorizontal: 24,
    },
});
