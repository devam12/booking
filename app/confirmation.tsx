import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useMemo } from 'react';
import { Image, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { BOOKINGS, USERS } from '../constants/database';
import { useBooking } from '../context/BookingContext';

export default function ConfirmationScreen() {
    const router = useRouter();
    const { state, resetBooking } = useBooking();
    const { selectedDate, selectedSlot, selectedMentor } = state;

    // derived data for display
    const displayData = useMemo(() => {
        // SCENARIO 1: User just completed a booking flow
        if (selectedMentor && selectedDate && selectedSlot) {
            // Calculate end time (assuming 60 min slots)
            // Slot time is "HH:MM AM/PM" or we can parse from ID if needed for robustness.
            // ID format: mentorId-YYYY-MM-DD-HH:MM
            const parts = selectedSlot.id.split('-');
            const rawTime = parts[parts.length - 1]; // "HH:MM" (24h)

            const [h, m] = rawTime.split(':').map(Number);
            const endH = (h + 1) % 24;

            const format12 = (hour: number, min: number) => {
                const ampm = hour >= 12 ? 'PM' : 'AM';
                const h12 = hour % 12 || 12;
                return `${h12}:${min < 10 ? '0' + min : min} ${ampm}`;
            };

            const timeRange = `${format12(h, m)} - ${format12(endH, m)}`;

            // Date Formatting
            // selectedDate is "YYYY-MM-DD"
            const [y, demoMonth, d] = selectedDate.split('-').map(Number);
            const dateObj = new Date(y, demoMonth - 1, d);
            const dateStr = dateObj.toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });

            return {
                mentor: selectedMentor,
                dateStr,
                timeRange,
                meetingId: selectedSlot.id
            };
        }

        // SCENARIO 2: Fallback / Demo Mode (User navigated directly or refreshed)
        // Show the first CONFIRMED booking from database so the screen isn't empty (Request: "fetch atleat one confirmation details")
        const lastBooking = BOOKINGS.find(b => b.status === 'CONFIRMED');
        if (lastBooking) {
            const mentor = USERS.find(u => u.id === lastBooking.mentor_id) || USERS[0];
            // lastBooking.start is "2025-01-10T14:00+05:30"
            const dateObj = new Date(lastBooking.start);

            const dateStr = dateObj.toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });

            // Time range from DB is accurate
            const startObj = new Date(lastBooking.start);
            const endObj = new Date(lastBooking.end); // Assuming 'end' exists in DB record as used in booking match
            // Note: In constant/database.ts, BOOKINGS items HAVE 'end' property.

            const formatTime = (d: Date) => d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
            const timeRange = `${formatTime(startObj)} - ${formatTime(endObj)}`;

            // Map DB user to Mentor type for UI
            const mentorDisplay = {
                id: mentor.id,
                name: mentor.name,
                specialty: mentor.specialty || 'General',
                avatar: mentor.avatar || '',
                timezone: mentor.timezone || 'UTC',
                availability: [] // not needed for display
            };

            return {
                mentor: mentorDisplay,
                dateStr,
                timeRange,
                meetingId: lastBooking.id
            };
        }

        return null;
    }, [selectedMentor, selectedDate, selectedSlot]);

    if (!displayData) {
        return (
            <View style={styles.container}>
                <View style={styles.emptyContainer}>
                    <Ionicons name="alert-circle-outline" size={48} color="#9CA3AF" />
                    <Text style={styles.emptyText}>No confirmation details available.</Text>
                    <TouchableOpacity onPress={() => router.replace('/')} style={styles.emptyButton}>
                        <Text style={styles.emptyButtonText}>Go Home</Text>
                    </TouchableOpacity>
                </View>
            </View>
        );
    }

    const handleClose = () => {
        resetBooking();
        router.replace('/');
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Booking Confirmed</Text>
                <TouchableOpacity onPress={handleClose}>
                    <Ionicons name="close" size={24} color="#111827" />
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <View style={styles.successContainer}>
                    <View style={styles.checkmarkCircle}>
                        <Ionicons name="checkmark" size={48} color="white" />
                    </View>
                    <Text style={styles.successText}>Your session is confirmed</Text>
                </View>

                <View style={styles.detailsCard}>
                    <View style={styles.mentorProfile}>
                        <Image source={{ uri: displayData.mentor.avatar }} style={styles.avatar} />
                        <View>
                            <Text style={styles.mentorName}>{displayData.mentor.name}</Text>
                            <Text style={styles.mentorLabel}>{displayData.mentor.specialty} Mentor</Text>
                        </View>
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.infoRow}>
                        <Ionicons name="calendar-outline" size={20} color="#6B7280" style={styles.infoIcon} />
                        <View>
                            <Text style={styles.infoLabel}>Date</Text>
                            <Text style={styles.infoValue}>{displayData.dateStr}</Text>
                        </View>
                    </View>

                    <View style={styles.infoRow}>
                        <Ionicons name="time-outline" size={20} color="#6B7280" style={styles.infoIcon} />
                        <View>
                            <Text style={styles.infoLabel}>Time</Text>
                            <Text style={styles.infoValue}>{displayData.timeRange}</Text>
                        </View>
                    </View>

                    <View style={styles.infoRow}>
                        <Ionicons name="location-outline" size={20} color="#6B7280" style={styles.infoIcon} />
                        <View>
                            <Text style={styles.infoLabel}>Timezone</Text>
                            <Text style={styles.infoValue}>{displayData.mentor.timezone}</Text>
                        </View>
                    </View>
                </View>

                <View style={styles.graySection}>
                    <Text style={styles.sectionLabel}>Meeting link</Text>
                    <Text style={styles.sectionValue}>meet.google.com/{displayData.meetingId.substring(0, 15)}...</Text>
                </View>

                <View style={[styles.graySection, styles.disclaimerSection]}>
                    <Text style={styles.disclaimerText}>
                        A calendar invite has been sent to your email. You'll receive a reminder 24 hours before the session.
                    </Text>
                </View>

                <View style={styles.footer}>
                    <TouchableOpacity style={styles.primaryButton}>
                        <Text style={styles.primaryButtonText}>Add to Calendar</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.secondaryButton}
                        onPress={handleClose}
                    >
                        <Text style={styles.secondaryButtonText}>View My Sessions</Text>
                    </TouchableOpacity>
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
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 24,
        paddingTop: 16,
        paddingBottom: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#F3F4F6',
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: '500',
        color: '#111827',
    },
    scrollContent: {
        padding: 24,
    },
    successContainer: {
        alignItems: 'center',
        marginTop: 20,
        marginBottom: 32,
    },
    checkmarkCircle: {
        width: 72,
        height: 72,
        borderRadius: 36,
        backgroundColor: '#9810FA',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 24,
    },
    successText: {
        fontSize: 18,
        fontWeight: '400',
        color: '#374151',
    },
    detailsCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#E5E7EB',
        padding: 20,
        marginBottom: 20,
    },
    mentorProfile: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
        marginBottom: 4,
    },
    avatar: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: '#E5E7EB',
    },
    mentorName: {
        fontSize: 16,
        fontWeight: '500',
        color: '#111827',
    },
    mentorLabel: {
        fontSize: 14,
        color: '#6B7280',
        marginTop: 2,
    },
    divider: {
        height: 1,
        backgroundColor: '#F3F4F6',
        marginVertical: 16,
    },
    infoRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 14,
        marginBottom: 20,
    },
    infoIcon: {
        marginTop: 2,
    },
    infoLabel: {
        fontSize: 14,
        color: '#6B7280',
        fontWeight: '400',
        marginBottom: 4,
    },
    infoValue: {
        fontSize: 16,
        fontWeight: '400',
        color: '#111827',
    },
    graySection: {
        backgroundColor: '#F9FAFB',
        borderRadius: 8,
        padding: 16,
        marginBottom: 16,
    },
    sectionLabel: {
        fontSize: 13,
        color: '#6B7280',
        fontWeight: '400',
    },
    sectionValue: {
        fontSize: 15,
        color: '#111827',
        marginTop: 8,
    },
    disclaimerSection: {
        backgroundColor: '#FAFAFA',
    },
    disclaimerText: {
        fontSize: 14,
        color: '#4B5563',
        lineHeight: 22,
    },
    footer: {
        gap: 12,
        marginTop: 10,
        paddingBottom: 20,
    },
    primaryButton: {
        backgroundColor: '#9810FA',
        borderRadius: 10,
        paddingVertical: 16,
        alignItems: 'center',
    },
    primaryButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '500',
    },
    secondaryButton: {
        backgroundColor: '#FFFFFF',
        borderRadius: 10,
        paddingVertical: 16,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#E5E7EB',
    },
    secondaryButtonText: {
        color: '#374151',
        fontSize: 16,
        fontWeight: '500',
    },
    // Empty state styles
    emptyContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
    },
    emptyText: {
        fontSize: 16,
        color: '#4B5563',
        marginTop: 16,
        marginBottom: 24,
    },
    emptyButton: {
        paddingVertical: 12,
        paddingHorizontal: 24,
        backgroundColor: '#F3F4F6',
        borderRadius: 8,
    },
    emptyButtonText: {
        color: '#111827',
        fontWeight: '500',
    }
});
