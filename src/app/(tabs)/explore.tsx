import { Image } from 'expo-image';
import { SymbolView } from 'expo-symbols';
import React from 'react';
import { Platform, Pressable, ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ExternalLink } from '@/components/external-link';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Collapsible } from '@/components/ui/collapsible';
import { WebBadge } from '@/components/web-badge';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function TabTwoScreen() {
  const safeAreaInsets = useSafeAreaInsets();
  const insets = {
    ...safeAreaInsets,
    bottom: safeAreaInsets.bottom + BottomTabInset + Spacing.three,
  };
  const theme = useTheme();

  const contentPlatformStyle = Platform.select({
    android: {
      paddingTop: insets.top,
      paddingLeft: insets.left,
      paddingRight: insets.right,
      paddingBottom: insets.bottom,
    },
    web: {
      paddingTop: Spacing.six,
      paddingBottom: Spacing.four,
    },
  });

  return (
    <ScrollView
      style={[styles.scrollView, { backgroundColor: theme.background }]}
      contentInset={insets}
      contentContainerStyle={[styles.contentContainer, contentPlatformStyle]}>
      <ThemedView style={styles.container}>
        <ThemedView style={styles.titleContainer}>
          <ThemedText type="subtitle">Обзор</ThemedText>
          <ThemedText style={styles.centerText} themeColor="textSecondary">
            Это стартовое приложение содержит примеры кода для быстрого старта.
          </ThemedText>

          <ExternalLink href="https://docs.expo.dev" asChild>
            <Pressable style={({ pressed }) => pressed && styles.pressed}>
              <ThemedView type="backgroundElement" style={styles.linkButton}>
                <ThemedText type="link">Документация Expo</ThemedText>
                <SymbolView
                  tintColor={theme.text}
                  name={{ ios: 'arrow.up.right.square', android: 'link', web: 'link' }}
                  size={12}
                />
              </ThemedView>
            </Pressable>
          </ExternalLink>
        </ThemedView>

        <ThemedView style={styles.sectionsWrapper}>
          <Collapsible title="Файловая маршрутизация">
            <ThemedText type="small">
              В приложении два экрана: <ThemedText type="code">src/app/(tabs)/index.tsx</ThemedText>{' '}
              и <ThemedText type="code">src/app/(tabs)/explore.tsx</ThemedText>
            </ThemedText>
            <ThemedText type="small">
              Файл <ThemedText type="code">src/app/(tabs)/_layout.tsx</ThemedText>{' '}
              настраивает навигатор вкладок.
            </ThemedText>
            <ExternalLink href="https://docs.expo.dev/router/introduction">
              <ThemedText type="linkPrimary">Узнать больше</ThemedText>
            </ExternalLink>
          </Collapsible>

          <Collapsible title="Поддержка Android, iOS и веб">
            <ThemedView type="backgroundElement" style={styles.collapsibleContent}>
              <ThemedText type="small">
                Вы можете открыть проект на Android, iOS и в браузере. Для веб-версии нажмите{' '}
                <ThemedText type="smallBold">w</ThemedText> в терминале.
              </ThemedText>
              <Image
                source={require('@/assets/images/tutorial-web.png')}
                style={styles.imageTutorial}
              />
            </ThemedView>
          </Collapsible>

          <Collapsible title="Изображения">
            <ThemedText type="small">
              Для статических изображений используйте суффиксы <ThemedText type="code">@2x</ThemedText> и{' '}
              <ThemedText type="code">@3x</ThemedText> для разных плотностей экрана.
            </ThemedText>
            <Image source={require('@/assets/images/react-logo.png')} style={styles.imageReact} />
            <ExternalLink href="https://reactnative.dev/docs/images">
              <ThemedText type="linkPrimary">Узнать больше</ThemedText>
            </ExternalLink>
          </Collapsible>

          <Collapsible title="Компоненты со светлой и тёмной темой">
            <ThemedText type="small">
              Шаблон поддерживает светлую и тёмную тему. Хук{' '}
              <ThemedText type="code">useColorScheme()</ThemedText> позволяет определить текущую схему и адаптировать цвета UI.
            </ThemedText>
            <ExternalLink href="https://docs.expo.dev/develop/user-interface/color-themes/">
              <ThemedText type="linkPrimary">Узнать больше</ThemedText>
            </ExternalLink>
          </Collapsible>

          <Collapsible title="Анимации">
            <ThemedText type="small">
              Шаблон включает пример анимированного компонента.{' '}
              <ThemedText type="code">src/components/ui/collapsible.tsx</ThemedText> использует библиотеку{' '}
              <ThemedText type="code">react-native-reanimated</ThemedText> для анимации раскрытия подсказки.
            </ThemedText>
          </Collapsible>
        </ThemedView>
        {Platform.OS === 'web' && <WebBadge />}
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: { flex: 1 },
  contentContainer: { flexDirection: 'row', justifyContent: 'center' },
  container: { maxWidth: MaxContentWidth, flexGrow: 1 },
  titleContainer: {
    gap: Spacing.three,
    alignItems: 'center',
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.six,
  },
  centerText: { textAlign: 'center' },
  pressed: { opacity: 0.7 },
  linkButton: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.two,
    borderRadius: Spacing.five,
    justifyContent: 'center',
    gap: Spacing.one,
    alignItems: 'center',
  },
  sectionsWrapper: {
    gap: Spacing.five,
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.three,
  },
  collapsibleContent: { alignItems: 'center' },
  imageTutorial: {
    width: '100%',
    aspectRatio: 296 / 171,
    borderRadius: Spacing.three,
    marginTop: Spacing.two,
  },
  imageReact: { width: 100, height: 100, alignSelf: 'center' },
});
