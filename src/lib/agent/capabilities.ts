import type { IconName } from '@/components/ui/icon';
import { strings } from '@/i18n';

/**
 * What the assistant can do, as tiles (Home, the empty chat, the composer's shortcut). A tile opens a
 * guide: a card in the chat that asks for the one missing piece with real choices (ingredients,
 * accounts, categories) and then sends the finished question. No model call until then.
 */
export type GuideKind = 'ingredient' | 'creator' | 'category' | 'pantry' | 'menu' | 'write';

export interface Capability {
  kind: GuideKind;
  icon: IconName;
  title: string;
  hint: string;
}

/** A tile whose texts are read from the app's language each time they are used. */
const capability = (kind: GuideKind, icon: IconName): Capability => ({
  kind,
  icon,
  get title() {
    return strings().agent.capabilities[kind].title;
  },
  get hint() {
    return strings().agent.capabilities[kind].hint;
  },
});

export const CAPABILITIES: Capability[] = [
  capability('ingredient', 'leaf-outline'),
  capability('creator', 'people-outline'),
  capability('category', 'grid-outline'),
  capability('pantry', 'cube-outline'),
  capability('menu', 'calendar-outline'),
  capability('write', 'sparkles-outline'),
];

/** The four Home shows (the chat has them all): the jobs people start with most. */
export const HOME_CAPABILITIES = CAPABILITIES.filter((c) => ['ingredient', 'creator', 'pantry', 'menu'].includes(c.kind));
