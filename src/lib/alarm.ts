import { requireOptionalNativeModule } from 'expo';
import { Platform } from 'react-native';

import { getLang, strings, type Lang } from '@/i18n';

// Builds made before expo-notifications was added do not have its native module; importing it there
// would crash. Without it, timers still work in the app (haptics + the on-screen alarm).
const available = Platform.OS !== 'web' && requireOptionalNativeModule('ExpoNotificationScheduler') != null;

type NotificationsModule = typeof import('expo-notifications');
let cached: NotificationsModule | null = null;

/** expo-notifications, or null where this build has no native module (alarms, push). */
export function notifications(): NotificationsModule | null {
  if (!available) return null;
  if (!cached) {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    cached = require('expo-notifications') as NotificationsModule;
  }
  return cached;
}

const CHANNEL = 'cooking-timers';
let prepared: Promise<boolean> | null = null;
/** The language Android's channel was last named in. */
let channelLang: Lang | null = null;

/** Android: creates the alarm channel, and names it again when the app's language has changed. */
async function nameChannel(N: NotificationsModule) {
  if (Platform.OS !== 'android' || channelLang === getLang()) return;
  channelLang = getLang();
  await N.setNotificationChannelAsync(CHANNEL, {
    name: strings().cook.timer.channel,
    importance: N.AndroidImportance.HIGH,
    sound: 'default',
    vibrationPattern: [0, 400, 200, 400],
  });
}

/**
 * Asks for notification permission once and sets up how alarms behave: while the app is open the
 * sound plays but the system banner stays hidden (the app shows its own alarm card).
 */
export function prepareAlarms(): Promise<boolean> {
  const N = notifications();
  if (!N) return Promise.resolve(false);
  if (!prepared) {
    prepared = (async () => {
      N.setNotificationHandler({
        handleNotification: async () => ({ shouldShowBanner: false, shouldShowList: true, shouldPlaySound: true, shouldSetBadge: false }),
      });
      await nameChannel(N);
      const current = await N.getPermissionsAsync();
      if (current.granted) return true;
      const asked = await N.requestPermissionsAsync();
      return asked.granted;
    })().catch(() => false);
  }
  return prepared;
}

/** Schedules the alarm notification for `endsAt` (ms timestamp). Returns its id, or null when unavailable. */
export async function scheduleAlarm(endsAt: number, title: string, body: string): Promise<string | null> {
  const N = notifications();
  if (!N || !(await prepareAlarms())) return null;
  try {
    await nameChannel(N);
    return await N.scheduleNotificationAsync({
      content: { title, body, sound: 'default' },
      trigger: { type: N.SchedulableTriggerInputTypes.DATE, date: endsAt, channelId: CHANNEL },
    });
  } catch {
    return null;
  }
}

export async function cancelAlarm(id: string | undefined) {
  const N = notifications();
  if (!N || !id) return;
  try {
    await N.cancelScheduledNotificationAsync(id);
  } catch {
    // already fired or gone
  }
}
