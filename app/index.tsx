import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { DemoNavigation } from '../components/DemoNavigation';

export default function Home() {
  return (
    <SafeAreaView style={styles.container}>
      <DemoNavigation />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>Mentor Scheduling Assignment</Text>
          <Text style={styles.subtitle}>Job Hunting Technical Task</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Key Features Implemented:</Text>
          <View style={styles.featureList}>
            <Text style={styles.featureItem}>• Pixel-perfect implementation from Figma mocks</Text>
            <Text style={styles.featureItem}>• Dynamic availability resolution from relational tables</Text>
            <Text style={styles.featureItem}>• Conflict detection rule (Step 4: 09:00 AM slots)</Text>
            <Text style={styles.featureItem}>• State modeling with React Context & Immutable updates</Text>
            <Text style={styles.featureItem}>• Responsive layouts for Expo mobile</Text>
          </View>
        </View>

        <View style={styles.instructionCard}>
          <Text style={styles.instructionTitle}>How to Demo:</Text>
          <Text style={styles.instructionText}>
            1. Start with the "Availability" screen to see the weekly schedule.
          </Text>
          <Text style={styles.instructionText}>
            2. Notice that Wednesday Jan 8 shows "No slots" (Empty state rule).
          </Text>
          <Text style={styles.instructionText}>
            3. Select any slot for Anita Sharma or Lucas Ferreira.
          </Text>
          <Text style={styles.instructionText}>
            4. Try booking a "09:00 AM" slot to simulate a conflict & reschedule flow.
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
  scrollContent: {
    padding: 24,
  },
  header: {
    marginBottom: 32,
    marginTop: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    marginTop: 8,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 16,
  },
  featureList: {
    gap: 12,
  },
  featureItem: {
    fontSize: 15,
    color: '#4B5563',
    lineHeight: 22,
  },
  instructionCard: {
    backgroundColor: '#F9FAFB',
    borderRadius: 16,
    padding: 24,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  instructionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 12,
  },
  instructionText: {
    fontSize: 14,
    color: '#4B5563',
    lineHeight: 20,
    marginBottom: 8,
  },
});
