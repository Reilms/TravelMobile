import { LinearGradient } from 'expo-linear-gradient';
import { ImageBackground, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PrimaryButton } from '../../../shared/components/PrimaryButton';
import { colors, fonts, radius, spacing } from '../../../shared/theme/theme';

const heroImage =
  'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=80';

export function WelcomeScreen({ navigation }) {
  return (
    <ImageBackground source={{ uri: heroImage }} style={styles.bg}>
      <LinearGradient colors={[colors.overlayDarkStart, colors.overlayDarkEnd]} style={styles.overlay}>
        <SafeAreaView style={styles.safe}>
          <View style={styles.logoWrap}>
            <View style={styles.logoCircle}>
              <Text style={styles.logoIcon}>A</Text>
            </View>
            <Text style={styles.logoText}>AETHER TRAVEL</Text>
          </View>

          <View style={styles.glassCard}>
            <Text style={styles.title}>Explore the world with AI</Text>
            <Text style={styles.subtitle}>
              Your personalized journey begins here. Discover hidden gems with our smart travel
              assistant.
            </Text>

            <PrimaryButton title="Get Started" onPress={() => navigation.navigate('Register')} />
            <PrimaryButton
              title="I already have an account"
              variant="ghost"
              onPress={() => navigation.navigate('Login')}
            />

            <Text style={styles.continue}>OR CONTINUE WITH</Text>
            <View style={styles.socialRow}>
              {['apple', 'logo-google', 'logo-facebook'].map((icon) => (
                <Pressable key={icon} style={styles.social}>
                  <Text style={styles.socialText}>{icon === 'apple' ? 'A' : icon === 'logo-google' ? 'G' : 'f'}</Text>
                </Pressable>
              ))}
            </View>
          </View>
        </SafeAreaView>
      </LinearGradient>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: {
    flex: 1,
  },
  overlay: {
    flex: 1,
  },
  safe: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    paddingBottom: spacing.lg,
  },
  logoWrap: {
    alignItems: 'center',
    marginTop: spacing.lg,
    gap: spacing.sm,
  },
  logoCircle: {
    width: 42,
    height: 42,
    borderRadius: radius.pill,
    backgroundColor: colors.whiteAlpha30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoIcon: {
    color: colors.white,
    fontFamily: fonts.bold,
    fontSize: 20,
  },
  logoText: {
    color: colors.onDark,
    letterSpacing: 1.4,
    fontSize: 11,
    fontFamily: fonts.bold,
  },
  glassCard: {
    backgroundColor: colors.glassBg,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    borderRadius: radius.lg,
    padding: spacing.lg,
    gap: spacing.md,
  },
  title: {
    color: colors.white,
    fontSize: 34,
    lineHeight: 38,
    fontFamily: fonts.extrabold,
  },
  subtitle: {
    color: colors.onDarkMuted,
    fontSize: 13,
    lineHeight: 20,
    fontFamily: fonts.medium,
  },
  continue: {
    textAlign: 'center',
    color: colors.onDarkSubtle,
    fontSize: 10,
    letterSpacing: 0.7,
    fontFamily: fonts.bold,
  },
  socialRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.md,
  },
  social: {
    width: 42,
    height: 42,
    borderRadius: radius.pill,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  socialText: {
    color: colors.dark,
    fontSize: 16,
    fontFamily: fonts.bold,
  },
});
