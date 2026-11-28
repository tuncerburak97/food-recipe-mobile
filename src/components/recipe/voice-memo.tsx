import { VoiceCard } from '@/components/voice/voice-card';
import { lower, stringsFor, useStrings } from '@/i18n';
import type { RecipeEntry, RecipeVoice } from '@/lib/types';
import { lengthLabel, voiceAudioSource } from '@/lib/voice-recipe';

/**
 * For a recipe told out loud ("Annemin tarifi"): plays the original recording. Renders nothing for
 * other recipes. The recording is private, so it loads with the user's headers on the first play.
 */
export function VoiceMemo({ entry }: { entry: RecipeEntry }) {
  if (!entry.voice) return null;
  return <Memo key={entry.voice.url} voice={entry.voice} />;
}

/** The user told the recipe themselves: the teller is "Ben" or "Me", whichever language it was saved in. */
function isSelf(teller: string | null | undefined): boolean {
  const name = teller?.trim();
  if (!name) return false;
  return lower(name, 'tr') === stringsFor('tr').recipe.voice.self || lower(name, 'en') === stringsFor('en').recipe.voice.self;
}

function Memo({ voice }: { voice: RecipeVoice }) {
  const t = useStrings().recipe.voice;
  const what = isSelf(voice.teller) ? t.ownRecording : voice.teller ? t.theirVoice : t.recording;
  return (
    <VoiceCard
      teller={voice.teller}
      subtitle={voice.durationSec ? `${what} · ${lengthLabel(voice.durationSec)}` : what}
      durationSec={voice.durationSec}
      waveform={voice.waveform}
      load={() => voiceAudioSource(voice.url)}
    />
  );
}
