import { usePathname, useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const NAVIGATION = [
    { label: 'Availability', route: '/available' },
    { label: 'Booking', route: '/booking' },
    { label: 'Confirmation', route: '/confirmation' },
    { label: 'Reschedule', route: '/reschedule' },
    { label: 'Empty State', route: '/empty-state' },
];

export function DemoNavigation() {
    const router = useRouter();
    const pathname = usePathname();

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Demo Navigation:</Text>
            <View style={styles.buttonWrapper}>
                {NAVIGATION.map((item) => {
                    const isActive = pathname === item.route;
                    return (
                        <TouchableOpacity
                            key={item.route}
                            onPress={() => router.push(item.route as any)}
                            style={[
                                styles.button,
                                isActive ? styles.activeButton : styles.inactiveButton
                            ]}
                        >
                            <Text style={[
                                styles.buttonText,
                                isActive ? styles.activeButtonText : styles.inactiveButtonText
                            ]}>
                                {item.label}
                            </Text>
                        </TouchableOpacity>
                    );
                })}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingVertical: 12,
        backgroundColor: '#fff',
        borderBottomWidth: 1,
        borderBottomColor: '#F3F4F6',
    },
    title: {
        fontSize: 13,
        color: '#9CA3AF',
        marginBottom: 8,
        paddingHorizontal: 16,
        fontWeight: '500',
    },
    buttonWrapper: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        paddingHorizontal: 12,
        gap: 8,
    },
    button: {
        paddingVertical: 6,
        paddingHorizontal: 12,
        borderRadius: 4,
        justifyContent: 'center',
        alignItems: 'center',
    },
    activeButton: {
        backgroundColor: '#9810FA',
    },
    inactiveButton: {
        backgroundColor: '#F3F4F6',
    },
    buttonText: {
        fontSize: 12,
        fontWeight: '400',
    },
    activeButtonText: {
        color: '#FFFFFF',
    },
    inactiveButtonText: {
        color: '#4B5563',
    },
});
