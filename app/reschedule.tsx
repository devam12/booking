import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useMemo } from 'react';
import { Image, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { USERS } from '../constants/database';
import { useBooking } from '../context/BookingContext';

export default function RescheduleScreen() {
    const router = useRouter();
    const { state, setSlot, getAvailableSlots } = useBooking();
    const { selectedMentor, selectedDate, selectedSlot } = state;

    const mentorDetails = useMemo(() => {
        return USERS.find(u => u.id === selectedMentor?.id) || USERS[0];
    }, [selectedMentor]);

    const alternatives = useMemo(() => {
        if (!selectedMentor || !selectedDate) return [];
        const slots = getAvailableSlots(selectedMentor.id, selectedDate);
        return slots.filter(s => s.isAvailable && s.id !== selectedSlot?.id);
    }, [selectedMentor, selectedDate, selectedSlot, getAvailableSlots]);

    if (!selectedMentor) return null;

    const handleSuggestSlot = (slot: any) => {
        setSlot(slot);
        router.replace('/confirmation');
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.headerNav}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="chevron-back" size={24} color="#111827" />
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <View style={styles.pageHeader}>
                    <Text style={styles.title}>Reschedule Session</Text>
                </View>

                {/* Current Booking Section */}
                <View style={styles.section}>
                    <Text style={styles.sectionLabel}>Current booking</Text>
                    <View style={styles.currentBookingCard}>
                        <View style={styles.mentorInfo}>
                            <View style={styles.avatarPlaceholder}>
                                {selectedMentor.avatar ? (
                                    <Image source={{ uri: selectedMentor.avatar }} style={styles.avatar} />
                                ) : (
                                    <View style={styles.avatar} />
                                )}
                            </View>
                            <View>
                                <Text style={styles.mentorName}>{selectedMentor.name}</Text>
                                <Text style={styles.mentorSpecialty}>{selectedMentor.specialty}</Text>
                            </View>
                        </View>

                        <View style={styles.bookingDetails}>
                            <View style={styles.detailRow}>
                                <Ionicons name="calendar-outline" size={18} color="#6B7280" />
                                <Text style={styles.detailText}>Monday, January 6, 2026</Text>
                            </View>
                            <View style={styles.detailRow}>
                                <Ionicons name="time-outline" size={18} color="#6B7280" />
                                <Text style={styles.detailText}>10:00 AM - 11:00 AM EST</Text>
                            </View>
                        </View>
                    </View>
                </View>

                {/* Alert Box */}
                <View style={styles.alertBox}>
                    <Ionicons name="alert-circle-outline" size={24} color="#D97706" />
                    <Text style={styles.alertText}>
                        Your mentor will be notified of the reschedule request.
                    </Text>
                </View>

                {/* Select New Date Section */}
                <View style={styles.newDateSection}>
                    <View style={styles.sectionTitleRow}>
                        <Ionicons name="calendar-outline" size={20} color="#374151" />
                        <Text style={styles.sectionTitle}>Select New Date</Text>
                    </View>

                    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.dateList}>
                        {[
                            { day: 'Mon', date: 'Jan 13' },
                            { day: 'Tue', date: 'Jan 14' },
                            { day: 'Wed', date: 'Jan 15', disabled: true },
                            { day: 'Thu', date: 'Jan 16' },
                            { day: 'Fri', date: 'Jan 17' },
                        ].map((item, index) => (
                            <TouchableOpacity
                                key={index}
                                style={[styles.dateCard, item.disabled && styles.disabledDateCard]}
                            >
                                <Text style={[styles.dayText, item.disabled && styles.disabledText]}>{item.day}</Text>
                                <Text style={[styles.dateText, item.disabled && styles.disabledText]}>{item.date}</Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </View>
            </ScrollView>

            <View style={styles.footer}>
                <TouchableOpacity
                    style={styles.cancelButton}
                    onPress={() => router.replace('/')}
                >
                    <Text style={styles.cancelButtonText}>Cancel and Close</Text>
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
        paddingVertical: 12,
    },
    backButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
    },
    scrollContent: {
        paddingHorizontal: 24,
        paddingBottom: 40,
    },
    pageHeader: {
        marginBottom: 24,
    },
    title: {
        fontSize: 24,
        fontWeight: '700',
        color: '#000000',
    },
    section: {
        marginBottom: 32,
    },
    sectionLabel: {
        fontSize: 14,
        color: '#6B7280',
        marginBottom: 12,
    },
    currentBookingCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#E5E7EB',
        padding: 16,
    },
    mentorInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        marginBottom: 16,
    },
    avatar: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: '#E5E7EB',
    },
    avatarPlaceholder: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: '#D1D5DB',
        overflow: 'hidden',
    },
    mentorName: {
        fontSize: 16,
        fontWeight: '600',
        color: '#111827',
    },
    mentorSpecialty: {
        fontSize: 14,
        color: '#6B7280',
        marginTop: 2,
    },
    bookingDetails: {
        gap: 10,
    },
    detailRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    detailText: {
        fontSize: 14,
        fontWeight: '500',
        color: '#4B5563',
    },
    sectionTitleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 16,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#111827',
    },
    // Updated Alert Box
    alertBox: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFBEB',
        padding: 16,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#FEF3C7',
        gap: 12,
        marginBottom: 32,
    },
    alertText: {
        fontSize: 14,
        color: '#B45309',
        fontWeight: '500',
        flex: 1,
        lineHeight: 20,
    },
    // New Date Selection Styles
    newDateSection: {
        marginBottom: 20,
    },
    dateList: {
        gap: 12,
        paddingBottom: 4,
    },
    dateCard: {
        width: 70,
        height: 80,
        borderRadius: 12,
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
    dayText: {
        fontSize: 14,
        color: '#4B5563',
        fontWeight: '400',
        marginBottom: 4,
    },
    dateText: {
        fontSize: 15,
        color: '#111827',
        fontWeight: '600',
    },
    disabledText: {
        color: '#D1D5DB',
    },
    // Footer adjustments if needed
    footer: {
        padding: 24,
        borderTopWidth: 1,
        borderTopColor: '#F3F4F6',
        backgroundColor: '#FFFFFF',
    },
    cancelButton: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        paddingVertical: 18,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#E5E7EB',
    },
    cancelButtonText: {
        color: '#4B5563',
        fontSize: 16,
        fontWeight: '600',
    },
});
