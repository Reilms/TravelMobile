import { LinearGradient } from 'expo-linear-gradient';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, spacing } from '../../../shared/theme/theme';

const plans = [
  { id: '1', month: 'May', destination: 'Georgia', budget: '$740' },
  { id: '2', month: 'June', destination: 'Turkey', budget: '$920' },
  { id: '3', month: 'July', destination: 'Thailand', budget: '$1,300' },
];

export function TripsScreen() {
  return (
    <LinearGradient colors={[colors.dark, colors.text]} style={styles.bg}>
      <SafeAreaView style={styles.safe}>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <Text style={styles.title}>My Trips</Text>
          <Text style={styles.subtitle}>Keep future routes in one timeline.</Text>

          {plans.map((plan) => (
            <View key={plan.id} style={styles.card}>
              <Text style={styles.month}>{plan.month}</Text>
              <Text style={styles.destination}>{plan.destination}</Text>
              <Text style={styles.budget}>Estimated budget: {plan.budget}</Text>
            </View>
          ))}
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  bg: {
    flex: 1,
  },
  safe: {
    flex: 1,
  },
  content: {
    padding: spacing.lg,
    gap: spacing.md,
  },
  title: {
    color: colors.text,
    fontSize: 32,
    fontWeight: '800',
  },
  subtitle: {
    color: colors.textMuted,
    marginBottom: spacing.sm,
  },
  card: {
    backgroundColor: colors.cardSoft,
    borderRadius: 18,
    padding: spacing.lg,
    borderColor: colors.border,
    borderWidth: 1,
    gap: spacing.xs,
  },
  month: {
    color: colors.accent,
    fontWeight: '700',
  },
  destination: {
    color: colors.text,
    fontSize: 20,
    fontWeight: '700',
  },
  budget: {
    color: colors.textMuted,
  },
});
