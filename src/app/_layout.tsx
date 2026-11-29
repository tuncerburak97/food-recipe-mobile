import { QueryClientProvider } from '@tanstack/react-query';
import { DarkTheme, DefaultTheme, router, SplashScreen, ThemeProvider } from 'expo-router';
import { Stack } from 'expo-router/stack';
import { StatusBar } from 'expo-status-bar';
import { Fragment, useEffect, useRef } from 'react';
import { Linking, Platform, StyleSheet, View } from 'react-native';

import { AccountEffects } from '@/components/account/account-effects';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/empty-state';
import { TimerAlarm } from '@/components/cook/timer-alarm';
import { GenerationWatcher, ToastHost } from '@/components/ui/toast-host';
import { useAppFonts } from '@/hooks/use-app-fonts';
import { useTheme } from '@/hooks/use-theme';
import { useLang, useStrings } from '@/i18n';
import { openPaywall, updateState, useAppConfig } from '@/lib/access';
import { identifyUser, track, useScreenTracking } from '@/lib/analytics';
import { usePushNotifications } from '@/lib/push';
import { queryClient, useMe } from '@/lib/queries';
import { AppearanceProvider } from '@/store/appearance';
import { takePendingShare } from '@/store/pending-share';
import { SessionProvider, useSession } from '@/store/session';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  return (
    <AppearanceProvider>
      <ThemedRoot />
    </AppearanceProvider>
  );
}

function ThemedRoot() {
  const { colors, isDark } = useTheme();
  const base = isDark ? DarkTheme : DefaultTheme;

  return (
    <ThemeProvider
      value={{
        ...base,
        colors: {
          ...base.colors,
          background: colors.background,
          card: colors.surface,
          primary: colors.accent,
          text: colors.text,
        },
      }}>
      <QueryClientProvider client={queryClient}>
        <SessionProvider>
          <StatusBar style={isDark ? 'light' : 'dark'} />
          <Localized />
        </SessionProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}

/**
 * Everything that shows text, mounted anew when the language changes: a screen that is open then
 * draws again in the new language, whatever it remembered. The session, the theme and the data stay
 * as they are; what the server wrote (paywall and onboarding wording, limits) is asked for again in
 * the new language.
 */
function Localized() {
  const lang = useLang();
  const first = useRef(lang);
  useEffect(() => {
    if (first.current === lang) return;
    first.current = lang;
    queryClient.invalidateQueries();
  }, [lang]);
  return (
    <Fragment key={lang}>
      <RootStack />
      <ToastHost />
      <TimerAlarm />
    </Fragment>
  );
}

function RootStack() {
  const { colors } = useTheme();
  const s = useStrings();
  const { status, retry } = useSession();
  const fontsReady = useAppFonts();
  const ready = status !== 'loading' && fontsReady;
  usePushNotifications(ready && status === 'ready');
  useScreenTracking(ready);

  useEffect(() => {
    if (ready) SplashScreen.hideAsync();
  }, [ready]);

  // A link shared on first launch waits behind onboarding; open it once the user is in: a recipe
  // someone sent ("shared:<token>"), or a video to add. Otherwise onboarding ends in the paywall,
  // when the server says so: it slides over the first screen, with "continue for free" as its way
  // out (billing.nudges.paywall_after_onboarding, billing.paywall.hard).
  const { billing } = useAppConfig();
  const greetWithPaywall = billing.enabled && billing.nudges.paywall_after_onboarding;
  // The welcome comes after that paywall (the paywall opens it), or at once when there is none.
  const greetWithWelcome = billing.onboarding.welcome.enabled;
  const previous = useRef(status);
  useEffect(() => {
    const finishedOnboarding = previous.current === 'onboarding' && status === 'ready';
    previous.current = status;
    if (!finishedOnboarding) return;
    const link = takePendingShare();
    if (link?.startsWith('shared:')) setTimeout(() => router.push(`/shared/${link.slice('shared:'.length)}`), 300);
    else if (link) setTimeout(() => router.push(`/import?url=${encodeURIComponent(link)}`), 300);
    else if (greetWithPaywall) setTimeout(() => openPaywall('onboarding'), 350);
    else if (greetWithWelcome) setTimeout(() => router.push('/tour'), 350);
  }, [status, greetWithPaywall, greetWithWelcome]);

  if (!ready) return null;
  if (status === 'error') {
    return (
      <View style={[styles.center, { backgroundColor: colors.background }]}>
        <EmptyState
          icon="cloud-offline-outline"
          tone="danger"
          title={s.common.errors.startup.title}
          message={s.common.errors.startup.message}>
          <Button title={s.common.actions.retry} icon="refresh" onPress={retry} />
        </EmptyState>
      </View>
    );
  }

  // A version the server no longer lets in: the update screen and nothing else.
  const update = updateState(billing.update, Platform.OS);
  if (update?.kind === 'required') {
    return (
      <View style={[styles.center, { backgroundColor: colors.background }]}>
        <EmptyState icon="cloud-download-outline" tone="accent" title={billing.update.required_title} message={billing.update.required_text}>
          <Button
            title={billing.update.cta}
            icon="arrow-up-circle-outline"
            onPress={() => {
              track('update_opened', { kind: 'required' });
              Linking.openURL(update.url).catch(() => {});
            }}
          />
        </EmptyState>
      </View>
    );
  }

  return (
    <>
      {status === 'ready' && <GenerationWatcher />}
      {status === 'ready' && <AccountEffects />}
      <AnalyticsIdentity />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.background },
        }}>
        <Stack.Protected guard={status === 'ready'}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="recipe/[id]" />
          <Stack.Screen name="creator/[username]" />
          <Stack.Screen name="profile" />
          <Stack.Screen name="creators" />
          <Stack.Screen name="inbox" />
          <Stack.Screen name="tour" options={{ presentation: 'fullScreenModal' }} />
          <Stack.Screen name="chef" options={{ gestureEnabled: false, contentStyle: { backgroundColor: colors.surface } }} />
          <Stack.Screen name="cook/[id]" options={{ presentation: 'fullScreenModal' }} />
          <Stack.Screen name="create" options={{ presentation: 'formSheet', sheetAllowedDetents: 'fitToContents', sheetGrabberVisible: true, sheetCornerRadius: 28, contentStyle: { backgroundColor: colors.surface } }} />
          <Stack.Screen name="import" options={{ presentation: 'modal', gestureEnabled: false }} />
          <Stack.Screen name="add" options={{ presentation: 'modal', contentStyle: { backgroundColor: colors.surface } }} />
          <Stack.Screen name="assistant/[id]" options={{ presentation: 'modal', contentStyle: { backgroundColor: colors.surface } }} />
          <Stack.Screen name="pantry" options={{ contentStyle: { backgroundColor: colors.surface } }} />
          <Stack.Screen name="shopping" options={{ contentStyle: { backgroundColor: colors.surface } }} />
          <Stack.Screen name="journal" options={{ contentStyle: { backgroundColor: colors.surface } }} />
          <Stack.Screen name="agent" options={{ contentStyle: { backgroundColor: colors.surface } }} />
          <Stack.Screen name="voice-recipe" options={{ presentation: 'modal', gestureEnabled: false, contentStyle: { backgroundColor: colors.surface } }} />
          <Stack.Screen name="account" options={{ contentStyle: { backgroundColor: colors.surface } }} />
          <Stack.Screen name="paywall" options={{ presentation: 'fullScreenModal', animation: 'slide_from_bottom', contentStyle: { backgroundColor: colors.surface } }} />
          <Stack.Screen name="shared/[token]" options={{ presentation: 'modal', contentStyle: { backgroundColor: colors.surface } }} />
          <Stack.Screen name="sign-in" options={{ presentation: 'formSheet', sheetAllowedDetents: 'fitToContents', sheetGrabberVisible: true, sheetCornerRadius: 28, contentStyle: { backgroundColor: colors.surface } }} />
          <Stack.Screen name="offer" options={{ presentation: 'formSheet', sheetAllowedDetents: 'fitToContents', sheetGrabberVisible: true, sheetCornerRadius: 28, contentStyle: { backgroundColor: colors.surface } }} />
          <Stack.Screen name="notifications-ask" options={{ presentation: 'formSheet', sheetAllowedDetents: 'fitToContents', sheetGrabberVisible: true, sheetCornerRadius: 28, contentStyle: { backgroundColor: colors.surface } }} />
          <Stack.Screen name="name" options={{ presentation: 'formSheet', sheetAllowedDetents: 'fitToContents', sheetGrabberVisible: true, sheetCornerRadius: 28, contentStyle: { backgroundColor: colors.surface } }} />
          <Stack.Screen name="update" options={{ presentation: 'formSheet', sheetAllowedDetents: 'fitToContents', sheetGrabberVisible: true, sheetCornerRadius: 28, contentStyle: { backgroundColor: colors.surface } }} />
        </Stack.Protected>
        <Stack.Protected guard={status === 'onboarding'}>
          <Stack.Screen name="onboarding" options={{ gestureEnabled: false }} />
        </Stack.Protected>

      </Stack>
    </>
  );
}

/** Links analytics to the backend user once the account is known. */
function AnalyticsIdentity() {
  const { data: me } = useMe();
  useEffect(() => {
    if (me) identifyUser(me);
  }, [me]);
  return null;
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center' },
});
