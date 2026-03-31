import { router } from 'expo-router';
import React, { useState } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useSubscription } from '@/context/subscription-context';

type Plan = 'monthly' | 'yearly';

const PLANS: { id: Plan; label: string; price: string; sub: string; badge?: string }[] = [
  {
    id: 'yearly',
    label: 'Год',
    price: '$59.99',
    sub: '$5.00 / месяц',
    badge: 'Скидка 50%',
  },
  {
    id: 'monthly',
    label: 'Месяц',
    price: '$9.99',
    sub: 'в месяц',
  },
];

const FEATURES = ['Безлимитный доступ', 'Приоритетная поддержка', 'Новые функции первым', 'Без рекламы навсегда'];

export default function PaywallScreen() {
  const [selected, setSelected] = useState<Plan>('yearly');
  const [loading, setLoading] = useState(false);
  const { purchase } = useSubscription();

  async function handleContinue() {
    setLoading(true);
    await purchase(selected);
    router.replace('/(tabs)');
  }

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safe}>
        <View style={styles.header}>
          <ThemedText style={styles.crown}>👑</ThemedText>
          <ThemedText type="title" style={styles.title}>
            Стать Premium
          </ThemedText>
          <ThemedText type="default" style={styles.subtitle}>
            Откройте всё. Отмена в любой момент.
          </ThemedText>
        </View>

        <View style={styles.features}>
          {FEATURES.map((f) => (
            <View key={f} style={styles.featureRow}>
              <ThemedText style={styles.check}>✓</ThemedText>
              <ThemedText>{f}</ThemedText>
            </View>
          ))}
        </View>

        <View style={styles.plans}>
          {PLANS.map((plan) => (
            <TouchableOpacity
              key={plan.id}
              style={[styles.planCard, selected === plan.id && styles.planCardSelected]}
              onPress={() => setSelected(plan.id)}
              activeOpacity={0.8}>
              <View style={styles.planCardLeft}>
                <View style={styles.planCardHeader}>
                  <ThemedText style={styles.planLabel}>{plan.label}</ThemedText>
                  {plan.badge && (
                    <View style={styles.badge}>
                      <ThemedText style={styles.badgeText}>{plan.badge}</ThemedText>
                    </View>
                  )}
                </View>
                <ThemedText style={styles.planSub}>{plan.sub}</ThemedText>
              </View>
              <ThemedText style={styles.planPrice}>{plan.price}</ThemedText>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          style={[styles.button, loading && styles.buttonDisabled]}
          onPress={handleContinue}
          disabled={loading}
          activeOpacity={0.8}>
          <ThemedText style={styles.buttonText}>
            {loading ? 'Обработка…' : 'Продолжить'}
          </ThemedText>
        </TouchableOpacity>

        <ThemedText style={styles.legal}>
          Оплата будет списана с вашего аккаунта. Подписка продлевается автоматически.
        </ThemedText>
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
    gap: Spacing.four,
  },
  header: { alignItems: 'center', gap: Spacing.two },
  crown: { fontSize: 48, lineHeight: 60 },
  title: { textAlign: 'center' },
  subtitle: { textAlign: 'center', opacity: 0.6 },
  features: { gap: Spacing.two },
  featureRow: { flexDirection: 'row', gap: Spacing.two, alignItems: 'center' },
  check: { color: '#208AEF', fontWeight: '700', fontSize: 16 },
  plans: { gap: Spacing.two },
  planCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#D0D0D0',
    borderRadius: 14,
    padding: Spacing.three,
  },
  planCardSelected: {
    borderColor: '#208AEF',
    backgroundColor: 'rgba(32, 138, 239, 0.06)',
  },
  planCardLeft: { gap: 4 },
  planCardHeader: { flexDirection: 'row', alignItems: 'center', gap: Spacing.two },
  planLabel: { fontWeight: '600', fontSize: 16 },
  planSub: { opacity: 0.6, fontSize: 13 },
  planPrice: { fontWeight: '700', fontSize: 18 },
  badge: {
    backgroundColor: '#208AEF',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  badgeText: { color: '#fff', fontSize: 11, fontWeight: '700' },
  button: {
    backgroundColor: '#208AEF',
    borderRadius: 16,
    paddingVertical: Spacing.three,
    alignItems: 'center',
  },
  buttonDisabled: { opacity: 0.6 },
  buttonText: { color: '#fff', fontWeight: '600', fontSize: 17 },
  legal: { textAlign: 'center', opacity: 0.4, fontSize: 11, lineHeight: 16 },
});
