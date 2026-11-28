import * as Haptics from 'expo-haptics';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { IngredientsStep, addTo } from '@/components/chef/ingredients-step';
import { Card } from '@/components/ui/card';
import { Chip, ChipWrap } from '@/components/ui/chip';
import { ChoiceCard } from '@/components/ui/choice-card';
import { Stepper } from '@/components/ui/stepper';
import { Text } from '@/components/ui/text';
import { TextField } from '@/components/ui/text-field';
import { WizardLayout } from '@/components/ui/wizard-layout';
import { lower, useStrings } from '@/i18n';
import { useLimitGate } from '@/lib/access';
import { describeError, isLimitError } from '@/lib/api';
import {
  CALORIE_LIMITS,
  EFFORTS,
  GOALS,
  MEALS,
  MOODS,
  PANTRY_MODES,
  TASTES,
  TIMES,
  defaultRequest,
} from '@/lib/chef';
import { upperTr } from '@/lib/format';
import type { CookProfile } from '@/lib/profile';
import { useMe, useStartGeneration } from '@/lib/queries';
import { showToast } from '@/store/toast';
import type { ChefRequest } from '@/lib/types';

type Step = 'ingredients' | 'meal' | 'taste' | 'goal' | 'mood' | 'amount' | 'extras';
const STEPS: Step[] = ['ingredients', 'meal', 'taste', 'goal', 'mood', 'amount', 'extras'];

/**
 * "Elimde ne var?": the user lists what they have and answers four quick questions about today;
 * a recipe is prepared in the background from these answers and their cooking profile.
 */
export default function ChefScreen() {
  const me = useMe().data;
  // The questions take a minute: say so first when today's AI recipe is already used.
  useLimitGate('ai_recipe');
  // Remount when the profile arrives so the defaults come from it.
  return <ChefFlow key={me?.profile ? 'profile' : 'none'} profile={me?.profile} />;
}

function close() {
  if (router.canGoBack()) router.back();
  else router.replace('/');
}

/** The note ideas live in the free-text note as comma-separated phrases; tapping one adds or removes it. */
function noteParts(note: string): string[] {
  return note
    .split(',')
    .map((p) => p.trim())
    .filter(Boolean);
}
function hasIdea(note: string, idea: string): boolean {
  const phrase = lower(idea);
  return noteParts(note).some((p) => lower(p) === phrase);
}
function toggleIdea(note: string, idea: string): string {
  const phrase = lower(idea);
  if (hasIdea(note, idea)) return noteParts(note).filter((p) => lower(p) !== phrase).join(', ');
  return [note.trim(), phrase].filter(Boolean).join(', ');
}

function ChefFlow({ profile }: { profile?: CookProfile }) {
  // Home's AI chef card can open this with ingredients already picked ("Tavuk", or the pantry).
  const { ingredients: preset } = useLocalSearchParams<{ ingredients?: string }>();
  const [req, setReq] = useState<ChefRequest>(() => {
    const base = defaultRequest(profile);
    const picked = (preset ?? '').split(',').map((x) => x.trim()).filter(Boolean);
    return picked.length ? { ...base, ingredients: picked } : base;
  });
  const [index, setIndex] = useState(0);
  const [forward, setForward] = useState(true);
  const [draft, setDraft] = useState('');
  const start = useStartGeneration();
  const s = useStrings();
  const t = s.chef;
  const step = STEPS[index];
  const last = index === STEPS.length - 1;

  const update = (patch: Partial<ChefRequest>) => setReq((r) => ({ ...r, ...patch }));
  const go = (to: number) => {
    setForward(to > index);
    setIndex(to);
  };

  const submit = () => {
    const ingredients = draft.trim() ? addTo(req.ingredients, draft) : req.ingredients;
    setDraft('');
    const final = { ...req, ingredients };
    setReq(final);
    start.mutate(final, {
      onSuccess: () => {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        showToast(t.started, 5000);
        close();
      },
      onError: (e) => {
        if (isLimitError(e)) return; // the paywall is already opening
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
        showToast({ title: describeError(e).title, message: describeError(e).message });
      },
    });
  };
  const next = () => {
    if (step === 'ingredients' && draft.trim()) {
      update({ ingredients: addTo(req.ingredients, draft) });
      setDraft('');
    }
    if (last) submit();
    else go(index + 1);
  };
  const back = () => (index > 0 ? go(index - 1) : close());
  // Choosing never moves on by itself: the user always taps "Devam".
  const choose = (patch: Partial<ChefRequest>) => update(patch);

  const canContinue = step !== 'ingredients' || req.ingredients.length > 0 || draft.trim().length > 0;
  const summary =
    step === 'ingredients'
      ? req.ingredients.length > 0
        ? t.summary.selected(req.ingredients.length)
        : draft.trim()
          ? undefined
          : t.summary.needOne
      : last
        ? t.summary.willNotify
        : undefined;

  const heading = t.headings[step];
  return (
    <WizardLayout
      flow={t.flow}
      title={heading.title}
      hint={heading.subtitle}
      step={index + 1}
      totalSteps={STEPS.length}
      onBack={back}
      onClose={close}
      forward={forward}
      summary={summary}
      next={{
        label: last ? t.create : s.common.actions.next,
        onPress: next,
        loading: start.isPending,
        disabled: !canContinue,
        icon: last ? 'sparkles-outline' : 'arrow-forward',
      }}>
      {step === 'ingredients' && (
        <IngredientsStep items={req.ingredients} draft={draft} setDraft={setDraft} onChange={(ingredients) => update({ ingredients })} />
      )}

      {step === 'meal' && (
        <View style={styles.grid} accessibilityRole="radiogroup">
          {MEALS.map((m) => (
            <ChoiceCard
              key={m.value}
              compact
              title={m.label}
              selected={req.meal === m.value}
              onPress={() => choose(m.value === 'dessert' ? { meal: m.value, taste: 'sweet' } : { meal: m.value })}
            />
          ))}
        </View>
      )}

      {step === 'taste' && (
        <View style={styles.list} accessibilityRole="radiogroup">
          {TASTES.map((o) => (
            <ChoiceCard key={o.value} title={o.label} description={o.hint} selected={req.taste === o.value} onPress={() => choose({ taste: o.value })} />
          ))}
        </View>
      )}

      {step === 'goal' && (
        <View style={styles.sections}>
          <View style={styles.list} accessibilityRole="radiogroup">
            {GOALS.map((g) => (
              <ChoiceCard
                key={g.value}
                title={g.label}
                description={g.hint}
                selected={req.goal === g.value}
                onPress={() => choose({ goal: g.value, calorie_limit: g.value === 'light' ? req.calorie_limit || 500 : 0 })}
              />
            ))}
          </View>
          {req.goal === 'light' && (
            <Question title={t.calories.title}>
              <View style={styles.grid} accessibilityRole="radiogroup">
                {CALORIE_LIMITS.map((c) => (
                  <ChoiceCard
                    key={c.value}
                    compact
                    title={c.label}
                    selected={req.calorie_limit === c.value}
                    onPress={() => update({ calorie_limit: c.value })}
                  />
                ))}
              </View>
            </Question>
          )}
        </View>
      )}

      {step === 'mood' && (
        <View style={styles.list} accessibilityRole="radiogroup">
          {MOODS.map((m) => (
            <ChoiceCard key={m.value} title={m.label} description={m.hint} selected={req.mood === m.value} onPress={() => choose({ mood: m.value })} />
          ))}
        </View>
      )}

      {step === 'amount' && (
        <View style={styles.sections}>
          <Card>
            <View style={styles.servings}>
              <View style={styles.flex}>
                <Text variant="headline">{t.servings.title}</Text>
                <Text variant="subhead" color="textSecondary">
                  {t.servings.hint}
                </Text>
              </View>
              <Stepper value={req.servings} onChange={(servings) => update({ servings })} max={12} unit={t.servings.unit(req.servings)} suffix={t.servings.suffix(req.servings)} />
            </View>
          </Card>

          <Question title={t.time.title}>
            <View style={styles.grid} accessibilityRole="radiogroup">
              {TIMES.map((o) => (
                <ChoiceCard key={o.value} compact title={o.label} selected={req.max_minutes === o.value} onPress={() => update({ max_minutes: o.value })} />
              ))}
            </View>
          </Question>

          <Question title={t.efforts.title}>
            <View style={styles.list} accessibilityRole="radiogroup">
              {EFFORTS.map((e) => (
                <ChoiceCard key={e.value} title={e.label} description={e.hint} selected={req.effort === e.value} onPress={() => update({ effort: e.value })} />
              ))}
            </View>
          </Question>
        </View>
      )}

      {step === 'extras' && (
        <View style={styles.sections}>
          <Question title={t.pantryModes.title}>
            <View style={styles.list} accessibilityRole="radiogroup">
              {PANTRY_MODES.map((m) => (
                <ChoiceCard
                  key={m.value}
                  title={m.label}
                  description={m.hint}
                  selected={req.pantry_mode === m.value}
                  onPress={() => update({ pantry_mode: m.value })}
                />
              ))}
            </View>
          </Question>

          <View style={styles.note}>
            <TextField
              label={t.note.label}
              value={req.note}
              onChangeText={(note) => update({ note })}
              placeholder={t.note.placeholder}
              multiline
              maxLength={300}
            />
            <Text variant="overline" color="textTertiary" style={styles.overline}>
              {upperTr(t.note.quickAdd)}
            </Text>
            <ChipWrap>
              {t.note.ideas.map((idea) => {
                const on = hasIdea(req.note, idea);
                return (
                  <Chip
                    key={idea}
                    label={idea}
                    tone="sunken"
                    selected={on}
                    icon={on ? 'checkmark' : undefined}
                    onPress={() => update({ note: toggleIdea(req.note, idea) })}
                  />
                );
              })}
            </ChipWrap>
          </View>
        </View>
      )}
    </WizardLayout>
  );
}

/** A smaller question inside a step (e.g. "Ne kadar vaktin var?"). */
function Question({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={styles.question}>
      <Text variant="title3" accessibilityRole="header">
        {title}
      </Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, gap: 2 },
  sections: { gap: 28 },
  question: { gap: 12 },
  list: { gap: 10 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  servings: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  note: { gap: 12 },
  overline: { marginTop: 4, paddingHorizontal: 2 },
});
