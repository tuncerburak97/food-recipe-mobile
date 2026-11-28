import { Pressable, StyleSheet, View } from 'react-native';

import { Avatar } from '@/components/ui/avatar';
import { IconButton } from '@/components/ui/icon-button';
import { Text } from '@/components/ui/text';
import { locale, stringsFor, useStrings, type Strings } from '@/i18n';
import { upperTr } from '@/lib/format';

function greeting(t: Strings['home']['greeting'], date = new Date()): string {
  const h = date.getHours();
  if (h < 5) return t.night;
  if (h < 11) return t.morning;
  if (h < 18) return t.day;
  return t.evening;
}

/** A guest's name is the word "guest" in the language the account was made in: not a name to greet. */
function isGuestWord(name: string): boolean {
  return name === stringsFor('tr').common.words.guest || name === stringsFor('en').common.words.guest;
}

interface Props {
  name?: string;
  onProfile: () => void;
  /** Recipes that finished in the background and were not opened yet. */
  unseen?: number;
  onInbox?: () => void;
}

/** Top of Home: the avatar with the date and a greeting (opens Profil), and the notifications bell. */
export function HomeHeader({ name, onProfile, unseen = 0, onInbox }: Props) {
  const s = useStrings();
  const t = s.home.greeting;
  const first = name?.trim().split(' ')[0];
  const today = new Date().toLocaleDateString(locale(), { weekday: 'long', day: 'numeric', month: 'long' });
  const hello = first && !isGuestWord(first) ? t.withName(greeting(t), first) : greeting(t);

  return (
    <View style={styles.row}>
      <Pressable
        onPress={onProfile}
        hitSlop={8}
        accessibilityRole="button"
        accessibilityLabel={t.profileLabel(hello)}
        style={({ pressed }) => [styles.who, pressed && styles.pressed]}>
        <Avatar name={name || s.common.words.guest} size={44} />
        <View style={styles.flex}>
          <Text variant="overline" color="textTertiary" numberOfLines={1}>
            {upperTr(today)}
          </Text>
          <Text variant="headline" numberOfLines={1}>
            {hello}
          </Text>
        </View>
      </Pressable>
      {onInbox && <IconButton icon="notifications-outline" label={s.home.notifications} badge={unseen} onPress={onInbox} />}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  who: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 48 },
  flex: { flex: 1, gap: 2 },
  pressed: { opacity: 0.7 },
});
