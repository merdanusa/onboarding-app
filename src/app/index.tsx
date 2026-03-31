import { Redirect } from 'expo-router';

import { useSubscription } from '@/context/subscription-context';

export default function Index() {
  const { isLoading, isSubscribed } = useSubscription();

  if (isLoading) return null;

  return <Redirect href={isSubscribed ? '/(tabs)' : '/onboarding'} />;
}
