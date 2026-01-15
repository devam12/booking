import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useMemo } from 'react';
import { Image, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { USERS } from '../constants/database';
import { useBooking } from '../context/BookingContext';

export default function ConfirmationScreen() {
    const router = useRouter();
    const { state, resetBooking } = useBooking();
    const { selectedDate, selectedSlot, selectedMentor } = state;

    const mentorDetails = useMemo(() => {
        return USERS.find(u => u.id === selectedMentor?.id) || USERS[0];
    }, [selectedMentor]);

    if (!selectedMentor || !selectedDate || !selectedSlot) {
        return (
            <View style={styles.container}>
                <Text>No active booking found.</Text>
                <TouchableOpacity onPress={() => router.replace('/')}>
                    <Text>Go Home</Text>
                </TouchableOpacity>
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
                        <Image source={{ uri: selectedMentor.avatar }} style={styles.avatar} />
                        <View>
                            <Text style={styles.mentorName}>{selectedMentor.name}</Text>
                            <Text style={styles.mentorLabel}>{selectedMentor.specialty} Mentor</Text>
                        </View>
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.infoRow}>
                        <Ionicons name="calendar-outline" size={20} color="#6B7280" style={styles.infoIcon} />
                        <View>
                            <Text style={styles.infoLabel}>Date</Text>
                            <Text style={styles.infoValue}>Monday, January 6, 2026</Text>
                        </View>
                    </View>

                    <View style={styles.infoRow}>
                        <Ionicons name="time-outline" size={20} color="#6B7280" style={styles.infoIcon} />
                        <View>
                            <Text style={styles.infoLabel}>Time</Text>
                            <Text style={styles.infoValue}>10:00 AM - 11:00 AM</Text>
                        </View>
                    </View>

                    <View style={styles.infoRow}>
                        <Ionicons name="location-outline" size={20} color="#6B7280" style={styles.infoIcon} />
                        <View>
                            <Text style={styles.infoLabel}>Timezone</Text>
                            <Text style={styles.infoValue}>Eastern Standard Time (EST)</Text>
                        </View>
                    </View>
                </View>

                <View style={styles.graySection}>
                    <Text style={styles.sectionLabel}>Meeting link</Text>
                    <Text style={styles.sectionValue}>meet.example.com/session-{selectedSlot.id.substring(0, 8)}</Text>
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
});
