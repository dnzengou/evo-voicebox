// Onboarding companion — a dismissible panel shown to first-run users
// with four steps the user actually has to do before the app is useful:
// download a model, create a profile, generate once, enable the MCP
// server for agents. Each step auto-ticks when it's done so the panel
// becomes a real progress tracker, not a checklist that lies.
//
// State lives in uiStore (`onboardingDismissed` persists across runs;
// `onboardingVisible` is session-only so the user can reopen from the
// help affordance without un-dismissing).

import { Link } from '@tanstack/react-router';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Circle, Sparkles, X } from 'lucide-react';
import { useEffect, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { useProfiles } from '@/lib/hooks/useProfiles';
import { useUIStore } from '@/stores/uiStore';

interface Step {
  key: 'model' | 'profile' | 'generate' | 'mcp';
  to: string;
  done: boolean;
}

export function WelcomeCompanion() {
  const { t } = useTranslation();
  const dismissed = useUIStore((s) => s.onboardingDismissed);
  const visible = useUIStore((s) => s.onboardingVisible);
  const setDismissed = useUIStore((s) => s.setOnboardingDismissed);
  const setVisible = useUIStore((s) => s.setOnboardingVisible);

  const { data: profiles } = useProfiles();
  const hasProfile = (profiles?.length ?? 0) > 0;
  // "Has sample" is a strong proxy for "has downloaded at least one
  // engine's model" because creating a profile requires generating a
  // sample, which requires a model.
  const hasSample = profiles?.some((p) => (p.sample_count ?? 0) > 0) ?? false;
  const hasGenerated = typeof window !== 'undefined'
    ? localStorage.getItem('voicebox:onboarding:generated') === '1'
    : false;
  const mcpEnabled = typeof window !== 'undefined'
    ? localStorage.getItem('voicebox:onboarding:mcp') === '1'
    : false;

  const steps = useMemo<Step[]>(
    () => [
      { key: 'model', to: '/models', done: hasSample || hasProfile },
      { key: 'profile', to: '/voices', done: hasProfile },
      { key: 'generate', to: '/', done: hasGenerated },
      { key: 'mcp', to: '/settings', done: mcpEnabled },
    ],
    [hasProfile, hasSample, hasGenerated, mcpEnabled],
  );

  const allDone = steps.every((s) => s.done);
  const done = steps.filter((s) => s.done).length;

  // Auto-hide once every step is ticked — users don't need a permanent
  // reminder that they've finished onboarding. The persisted dismissal
  // keeps it from returning after a refresh.
  useEffect(() => {
    if (allDone && !dismissed) {
      setDismissed(true);
      setVisible(false);
    }
  }, [allDone, dismissed, setDismissed, setVisible]);

  if (dismissed || !visible) return null;

  const close = () => {
    setDismissed(true);
    setVisible(false);
  };

  return (
    <AnimatePresence>
      <motion.aside
        key="welcome-companion"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 16 }}
        transition={{ duration: 0.25 }}
        className="fixed bottom-6 right-6 z-40 w-80 rounded-xl border border-border bg-card/95 backdrop-blur shadow-xl pointer-events-auto"
        role="complementary"
        aria-label={t('onboarding.title')}
      >
        <header className="flex items-start justify-between gap-2 px-4 pt-4 pb-2">
          <div className="flex items-center gap-2 min-w-0">
            <Sparkles className="h-4 w-4 text-primary shrink-0" aria-hidden />
            <h2 className="text-sm font-medium truncate">{t('onboarding.title')}</h2>
          </div>
          <button
            type="button"
            onClick={close}
            className="rounded-md p-1 text-muted-foreground hover:bg-background/60 hover:text-foreground transition-colors"
            aria-label={t('onboarding.dismiss')}
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </header>

        <p className="px-4 pb-3 text-xs text-muted-foreground">
          {t('onboarding.subtitle', { done, total: steps.length })}
        </p>

        <ol className="px-2 pb-2">
          {steps.map((step) => (
            <li key={step.key}>
              <Link
                to={step.to}
                onClick={() => setVisible(false)}
                className="flex items-start gap-3 rounded-lg px-2 py-2 text-sm hover:bg-background/60 transition-colors"
              >
                {step.done ? (
                  <Check className="mt-0.5 h-4 w-4 text-primary shrink-0" aria-hidden />
                ) : (
                  <Circle className="mt-0.5 h-4 w-4 text-muted-foreground shrink-0" aria-hidden />
                )}
                <span className="min-w-0 flex-1">
                  <span
                    className={
                      step.done
                        ? 'block text-muted-foreground line-through decoration-muted-foreground/40'
                        : 'block text-foreground'
                    }
                  >
                    {t(`onboarding.steps.${step.key}.title`)}
                  </span>
                  <span className="block text-xs text-muted-foreground">
                    {t(`onboarding.steps.${step.key}.description`)}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ol>

        <footer className="px-4 pb-4 pt-1 flex items-center justify-between">
          <span className="text-xs text-muted-foreground">
            {t('onboarding.progress', { done, total: steps.length })}
          </span>
          <Button variant="ghost" size="sm" onClick={close} className="h-7 px-2 text-xs">
            {t('onboarding.skip')}
          </Button>
        </footer>
      </motion.aside>
    </AnimatePresence>
  );
}
