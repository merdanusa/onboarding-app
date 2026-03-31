import { router } from 'expo-router';
import React from 'react';
import { Alert, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useSubscription } from '@/context/subscription-context';

const FEATURES = [
  { icon: '⚡', title: 'Умная аналитика', desc: 'Аналитика на базе ИИ, заточенная под вас.' },
  { icon: '🎯', title: 'Режим фокуса', desc: 'Блокируйте отвлекающие факторы и входите в поток.' },
  { icon: '📊', title: 'Отслеживание прогресса', desc: 'Визуализируйте свой рост с течением времени.' },
  { icon: '🔔', title: 'Умные напоминания', desc: 'Подсказки именно в нужный момент.' },
];

export default function HomeScreen() {
  const { plan, reset } = useSubscription();

  function handleReset() {
    Alert.alert('Сбросить подписку?', 'При следующем запуске вы вернётесь к онбордингу.', [
      { text: 'Отмена', style: 'cancel' },
      {
        text: 'Сбросить',
        style: 'destructive',
        onPress: async () => {
          await reset();
          router.replace('/');
        },
      },
    ]);
  }

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safe}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
          {/* Header */}
          <View style={styles.header}>
            <ThemedText type="title">С возвращением 👋</ThemedText>
            <View style={styles.badge}>
              <ThemedText style={styles.badgeText}>
                {plan === 'yearly' ? '⭐ Годовой' : '⭐ Месячный'} Premium
              </ThemedText>
            </View>
          </View>

          {/* Feature cards */}
          <View style={styles.grid}>
            {FEATURES.map((f) => (
              <ThemedView key={f.title} type="backgroundElement" style={styles.card}>
                <ThemedText style={styles.cardIcon}>{f.icon}</ThemedText>
                <ThemedText style={styles.cardTitle}>{f.title}</ThemedText>
                <ThemedText style={styles.cardDesc}>{f.desc}</ThemedText>
              </ThemedView>
            ))}
          </View>

          {/* Reset (dev helper) */}
          <TouchableOpacity style={styles.resetBtn} onPress={handleReset} activeOpacity={0.7}>
            <ThemedText style={styles.resetText}>Сбросить подписку (dev)</ThemedText>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  safe: { flex: 1 },
  scroll: {
    padding: Spacing.four,
    gap: Spacing.four,
  },
  header: { gap: Spacing.two },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(32, 138, 239, 0.12)',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  badgeText: { color: '#208AEF', fontWeight: '600', fontSize: 13 },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.three,
  },
  card: {
    borderRadius: 16,
    padding: Spacing.three,
    gap: Spacing.one,
    width: '47%',
  },
  cardIcon: { fontSize: 28, lineHeight: 36 },
  cardTitle: { fontWeight: '700', fontSize: 15 },
  cardDesc: { opacity: 0.6, fontSize: 13, lineHeight: 18 },
  resetBtn: { alignSelf: 'center', marginTop: Spacing.two },
  resetText: { opacity: 0.35, fontSize: 12 },
});
