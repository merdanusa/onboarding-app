import * as SecureStore from 'expo-secure-store';
import React, { createContext, useContext, useEffect, useState } from 'react';

const STORE_KEY = 'subscription_plan';

type Plan = 'monthly' | 'yearly';

interface SubscriptionContextValue {
  isLoading: boolean;
  isSubscribed: boolean;
  plan: Plan | null;
  purchase: (plan: Plan) => Promise<void>;
  reset: () => Promise<void>;
}

const SubscriptionContext = createContext<SubscriptionContextValue | null>(null);

export function SubscriptionProvider({ children }: { children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState(true);
  const [plan, setPlan] = useState<Plan | null>(null);

  useEffect(() => {
    SecureStore.getItemAsync(STORE_KEY).then((stored) => {
      if (stored === 'monthly' || stored === 'yearly') {
        setPlan(stored);
      }
      setIsLoading(false);
    });
  }, []);

  async function purchase(selectedPlan: Plan) {
    await SecureStore.setItemAsync(STORE_KEY, selectedPlan);
    setPlan(selectedPlan);
  }

  async function reset() {
    await SecureStore.deleteItemAsync(STORE_KEY);
    setPlan(null);
  }

  return (
    <SubscriptionContext.Provider
      value={{ isLoading, isSubscribed: plan !== null, plan, purchase, reset }}>
      {children}
    </SubscriptionContext.Provider>
  );
}

export function useSubscription() {
  const ctx = useContext(SubscriptionContext);
  if (!ctx) throw new Error('useSubscription must be used inside SubscriptionProvider');
  return ctx;
}
