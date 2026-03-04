import React from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { Screen } from '../components/layout/Screen';
import { Button } from '../components/ui';
import { Colors, FontSize, Spacing } from '../constants/theme';

// 👇 Customize these to match your app
const APP_NAME = 'Your App';
const APP_TAGLINE = 'Your tagline here.';
const APP_ICON = '✦';
const FEATURE_PILLS = ['Feature 1', 'Feature 2', 'Feature 3', 'Feature 4'];

interface HomeScreenProps {
  onLogin: () => void;
  onRegister: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ onLogin, onRegister }) => (
  <Screen>
    <View style={styles.container}>
      <View style={styles.heroSection}>
        <View style={styles.logoMark}>
          <Text style={styles.logoIcon}>{APP_ICON}</Text>
        </View>
        <Text style={styles.appName}>{APP_NAME}</Text>
        <Text style={styles.tagline}>{APP_TAGLINE}</Text>
      </View>
      <View style={styles.featuresRow}>
        {FEATURE_PILLS.map(f => (
          <View key={f} style={styles.featurePill}>
            <Text style={styles.featureText}>{f}</Text>
          </View>
        ))}
      </View>
      <View style={styles.authSection}>
        <Button label="Get Started" onPress={onRegister} variant="primary" />
        <View style={styles.gap} />
        <Button label="I have an account" onPress={onLogin} variant="ghost" />
      </View>
    </View>
  </Screen>
);

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'space-between', paddingHorizontal: Spacing.lg, paddingVertical: Spacing.xxl },
  heroSection: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  logoMark: {
    width: 88, height: 88, borderRadius: 28, backgroundColor: Colors.accent,
    alignItems: 'center', justifyContent: 'center', marginBottom: Spacing.lg,
    ...Platform.select({
      web: { boxShadow: `0px 8px 20px ${Colors.accent}88` },
      default: { shadowColor: Colors.accent, shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.5, shadowRadius: 20, elevation: 10 },
    }),
  },
  logoIcon: { fontSize: 44, color: Colors.textPrimary },
  appName: { fontSize: FontSize.xxxl, fontWeight: '800', color: Colors.textPrimary, letterSpacing: -1, marginBottom: Spacing.sm },
  tagline: { fontSize: FontSize.lg, color: Colors.textSecondary, textAlign: 'center', lineHeight: 26 },
  featuresRow: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm, justifyContent: 'center', marginBottom: Spacing.xl },
  featurePill: { backgroundColor: Colors.surfaceAlt, borderWidth: 1, borderColor: Colors.border, borderRadius: 999, paddingHorizontal: Spacing.md, paddingVertical: Spacing.xs },
  featureText: { color: Colors.textSecondary, fontSize: FontSize.sm, fontWeight: '500' },
  authSection: { paddingBottom: Spacing.md },
  gap: { height: Spacing.sm },
});
