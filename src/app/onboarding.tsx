import { router } from 'expo-router';
import React, { useState } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';

const STEPS = [
  {
    emoji: '✨',
    title: 'Всё что нужно,\nв одном месте',
    subtitle: 'Управляйте своими целями с умными инструментами для фокуса и ясности.',
  },
  {
    emoji: '🚀',
    title: 'Делайте больше\nкаждый день',
    subtitle: 'Откройте мощные функции, которые подстраиваются под вас и помогают расти.',
  },
];

export default function OnboardingScreen() {
  const [step, setStep] = useState(0);
  const current = STEPS[step];

  function handleContinue() {
    if (step < STEPS.length - 1) {
      setStep(step + 1);
    } else {
      router.replace('/paywall');
    }
  }

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safe}>
        {/* Dots */}
        <View style={styles.dots}>
          {STEPS.map((_, i) => (
            <View key={i} style={[styles.dot, i === step && styles.dotActive]} />
          ))}
        </View>

        {/* Content */}
        <View style={styles.content}>
          <ThemedText style={styles.emoji}>{current.emoji}</ThemedText>
          <ThemedText type="title" style={styles.title}>
            {current.title}
          </ThemedText>
          <ThemedText type="default" style={styles.subtitle}>
            {current.subtitle}
          </ThemedText>
        </View>

        {/* CTA */}
        <TouchableOpacity style={styles.button} onPress={handleContinue} activeOpacity={0.8}>
          <ThemedText style={styles.buttonText}>Продолжить</ThemedText>
        </TouchableOpacity>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  safe: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    paddingBottom: Spacing.four,
    paddingTop: Spacing.three,
  },
  dots: {
    flexDirection: 'row',
    gap: Spacing.two,
    alignSelf: 'center',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#D0D0D0',
  },
  dotActive: {
    width: 24,
    backgroundColor: '#208AEF',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: Spacing.three,
    paddingHorizontal: Spacing.three,
  },
  emoji: {
    fontSize: 72,
    lineHeight: 88,
  },
  title: {
    textAlign: 'center',
  },
  subtitle: {
    textAlign: 'center',
    opacity: 0.6,
    lineHeight: 24,
  },
  button: {
    backgroundColor: '#208AEF',
    borderRadius: 16,
    paddingVertical: Spacing.three,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 17,
  },
});
