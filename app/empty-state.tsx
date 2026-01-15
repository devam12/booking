import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Image, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useBooking } from '../context/BookingContext';

export default function EmptyStateScreen() {
    const router = useRouter();
    const { state } = useBooking();
    const mentor = state.selectedMentor;

    if (!mentor) return null;

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.headerNav}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="chevron-back" size={24} color="#111827" />
                </TouchableOpacity>
            </View>

            {/* Mentor Profile Header */}
            <View style={styles.mentorHeader}>
                <Image source={{ uri: mentor.avatar }} style={styles.avatar} />
                <View>
                    <Text style={styles.mentorName}>{mentor.name}</Text>
                    <Text style={styles.mentorSpecialty}>{mentor.specialty}</Text>
                </View>
            </View>
            <View style={styles.divider} />

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                {/* Central Illustration */}
                <View style={styles.illustrationContainer}>
                    <View style={styles.iconCircle}>
                        <Ionicons name="calendar-outline" size={40} color="#9CA3AF" />
                        <View style={styles.crossIcon}>
                            <Ionicons name="close" size={16} color="#9CA3AF" />
                        </View>
                    </View>
                </View>

                {/* Main Content */}
                <View style={styles.contentCenter}>
                    <Text style={styles.title}>No Available Slots</Text>
                    <Text style={styles.description}>
                        This mentor doesn't have any available time slots at the moment. Check back later or set up a notification.
                    </Text>
                </View>

                {/* Action Buttons */}
                <View style={styles.buttonGroup}>
                    <TouchableOpacity style={styles.primaryButton}>
                        <Ionicons name="notifications-outline" size={20} color="white" style={styles.buttonIcon} />
                        <Text style={styles.primaryButtonText}>Notify Me When Available</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.secondaryButton}
                        onPress={() => router.replace('/available')}
                    >
                        <Text style={styles.secondaryButtonText}>View Other Mentors</Text>
                    </TouchableOpacity>
                </View>

                {/* Suggestions Box (Assignment Step 5 detail) */}
                <View style={styles.suggestionsBox}>
                    <Text style={styles.suggestionsTitle}>What you can do:</Text>
                    <View style={styles.bulletList}>
                        <Text style={styles.bulletItem}>• Enable notifications to get alerted when slots open</Text>
                        <Text style={styles.bulletItem}>• Browse other mentors in {mentor.specialty}</Text>
                        <Text style={styles.bulletItem}>• Check this mentor's availability next week</Text>
                    </View>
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
        paddingBottom: 4,
    },
    backButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
    },
    mentorHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 24,
        paddingVertical: 16,
        gap: 12,
    },
    avatar: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: '#E5E7EB',
    },
    mentorName: {
        fontSize: 18,
        fontWeight: '700',
        color: '#111827',
    },
    mentorSpecialty: {
        fontSize: 14,
        color: '#6B7280',
        marginTop: 2,
    },
    divider: {
        height: 1,
        backgroundColor: '#F3F4F6',
    },
    scrollContent: {
        padding: 24,
        alignItems: 'center',
    },
    illustrationContainer: {
        marginTop: 40,
        marginBottom: 32,
    },
    iconCircle: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: '#F9FAFB',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
    },
    crossIcon: {
        position: 'absolute',
        bottom: 30,
        backgroundColor: 'transparent',
    },
    contentCenter: {
        alignItems: 'center',
        marginBottom: 32,
    },
    title: {
        fontSize: 20,
        fontWeight: '700',
        color: '#111827',
        marginBottom: 12,
    },
    description: {
        fontSize: 16,
        color: '#6B7280',
        textAlign: 'center',
        lineHeight: 24,
        paddingHorizontal: 10,
    },
    buttonGroup: {
        width: '100%',
        gap: 12,
        marginBottom: 40,
    },
    primaryButton: {
        backgroundColor: '#9810FA',
        borderRadius: 12,
        paddingVertical: 18,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
    },
    buttonIcon: {
        marginRight: 4,
    },
    primaryButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '600',
    },
    secondaryButton: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        paddingVertical: 18,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#E5E7EB',
    },
    secondaryButtonText: {
        color: '#4B5563',
        fontSize: 16,
        fontWeight: '600',
    },
    suggestionsBox: {
        backgroundColor: '#F9FAFB',
        borderRadius: 16,
        padding: 20,
        width: '100%',
    },
    suggestionsTitle: {
        fontSize: 15,
        fontWeight: '700',
        color: '#111827',
        marginBottom: 12,
    },
    bulletList: {
        gap: 8,
    },
    bulletItem: {
        fontSize: 14,
        color: '#4B5563',
        lineHeight: 20,
    },
});
