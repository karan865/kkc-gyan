import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaProvider } from '../shims/safe-area';
import { ExamProvider } from '../mobile/context/ExamContext';
import { LanguageProvider } from '../mobile/context/LanguageContext';
import { AlertHost } from './AlertHost';
import { createNavigation } from './navigation';
import { parseParams, type ScreenName } from './routes';
import { loadHierarchy } from '../engine/data';
import { getStorageMode, initStorage } from '../engine/storage';
import { getSession, getStartResponse } from '../engine/mock';
import { LoadingView } from '../mobile/components/LoadingView';
import { ErrorView } from '../mobile/components/ErrorView';
import { ScreenHeader } from '../mobile/components/ScreenHeader';

const HEADER_CONFIG: Partial<Record<ScreenName, { title: string; showBack: boolean }>> = {
  Topics: { title: 'Select Topic', showBack: true },
  Difficulty: { title: 'Select Difficulty', showBack: true },
  Practice: { title: 'Practice Test', showBack: true },
  Result: { title: 'Test Summary', showBack: false },
};

const PlaceholderScreen: React.FC<{ screen: ScreenName }> = ({ screen }) => (
  <View style={styles.placeholder}>
    <Text style={styles.placeholderText}>{screen} (ready for Stage 5/6 port)</Text>
  </View>
);

const ScreenInner: React.FC<{
  screen: ScreenName;
  onStorageModeChecked: (mode: 'idb' | 'localStorage' | 'memory') => void;
}> = ({ screen, onStorageModeChecked }) => {
  const navigation = useMemo(() => createNavigation(), []);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [resolvedParams, setResolvedParams] = useState<any>(() =>
    typeof window !== 'undefined' ? parseParams(screen, window.location.search) : {}
  );
  const [ScreenComp, setScreenComp] = useState<React.ComponentType<any> | null>(null);

  const bootstrap = useCallback(async () => {
    setError(null);
    setReady(false);
    try {
      const needsHierarchy = screen !== 'Splash' && screen !== 'Onboarding';
      const modPromise = loadScreenModule(screen);
      const storagePromise = initStorage().then(() => {
        onStorageModeChecked(getStorageMode());
      });
      const hierarchyPromise = needsHierarchy ? loadHierarchy() : Promise.resolve(null);

      const [, , mod] = await Promise.all([storagePromise, hierarchyPromise, modPromise]);

      const rawParams =
        typeof window !== 'undefined' ? parseParams(screen, window.location.search) || {} : {};

      if (screen === 'MockTest') {
        const sessionId = rawParams.sessionId;
        if (!sessionId) {
          setError('No mock test session specified.');
          return;
        }
        const loaded = await getStartResponse(sessionId);
        if (!loaded) {
          setError('Mock test session not found.');
          return;
        }
        if (loaded.session.status === 'COMPLETED') {
          window.location.replace(`/mock/result?session=${encodeURIComponent(sessionId)}`);
          return;
        }
        setResolvedParams({
          initialData: loaded.startData,
          savedAnswers: loaded.session.answers,
        });
      } else if (screen === 'MockResult') {
        const sessionId = rawParams.sessionId;
        if (!sessionId) {
          setError('No mock test result found.');
          return;
        }
        const session = await getSession(sessionId);
        if (!session || !session.scoreSummary) {
          setError('Mock test result not found.');
          return;
        }
        setResolvedParams({
          sessionId,
          scoreSummary: session.scoreSummary,
          examSlug: session.examSlug,
          paperSlug: session.paperSlug,
        });
      } else {
        setResolvedParams(rawParams);
      }

      setScreenComp(() => mod);
      setReady(true);
    } catch (e: any) {
      setError(
        e?.message || 'Could not load the question bank. Check your internet connection and retry.'
      );
    }
  }, [screen]);

  useEffect(() => {
    bootstrap();
  }, [bootstrap]);

  const headerCfg = HEADER_CONFIG[screen];

  if (error) {
    return (
      <View style={styles.root}>
        {headerCfg && (
          <ScreenHeader
            title={headerCfg.title}
            showBack={headerCfg.showBack}
            onBack={() => navigation.goBack()}
          />
        )}
        <ErrorView
          message={error}
          onRetry={
            screen === 'MockTest' || screen === 'MockResult'
              ? () => navigation.replace('MockInstructions')
              : bootstrap
          }
          retryTitle={
            screen === 'MockTest' || screen === 'MockResult' ? 'Go to Mock Tests' : 'Try Again'
          }
        />
      </View>
    );
  }

  if (!ready || !ScreenComp) {
    if (screen === 'Splash') {
      return <View style={styles.root} />;
    }
    return (
      <View style={styles.root}>
        {headerCfg && (
          <ScreenHeader
            title={headerCfg.title}
            showBack={headerCfg.showBack}
            onBack={() => navigation.goBack()}
          />
        )}
        <LoadingView />
      </View>
    );
  }

  return (
    <View style={styles.root}>
      {headerCfg && (
        <ScreenHeader
          title={headerCfg.title}
          showBack={headerCfg.showBack}
          onBack={() => navigation.goBack()}
        />
      )}
      <ScreenComp
        navigation={navigation}
        route={{ name: screen, params: resolvedParams }}
      />
    </View>
  );
};

async function loadScreenModule(screen: ScreenName): Promise<React.ComponentType<any>> {
  const loaders: Record<ScreenName, () => Promise<any>> = {
    Splash: () => import('../mobile/screens/SplashScreen').then((m) => m.SplashScreen),
    Onboarding: () => import('../mobile/screens/OnboardingScreen').then((m) => m.OnboardingScreen),
    ExamSelection: () =>
      import('../mobile/screens/ExamSelectionScreen').then((m) => m.ExamSelectionScreen),
    Subjects: () => import('../mobile/screens/SubjectsScreen').then((m) => m.SubjectsScreen),
    Topics: () => import('../mobile/screens/TopicsScreen').then((m) => m.TopicsScreen),
    Difficulty: () => import('../mobile/screens/DifficultyScreen').then((m) => m.DifficultyScreen),
    Practice: () => import('../mobile/screens/PracticeScreen').then((m) => m.PracticeScreen),
    Result: () => import('../mobile/screens/ResultScreen').then((m) => m.ResultScreen),
    MockInstructions: () =>
      import('../mobile/screens/MockInstructionsScreen').then((m) => m.MockInstructionsScreen),
    MockTest: () => import('../mobile/screens/MockTestScreen').then((m) => m.MockTestScreen),
    MockResult: () => import('../mobile/screens/MockResultScreen').then((m) => m.MockResultScreen),
    MockReview: () => import('../mobile/screens/MockReviewScreen').then((m) => m.MockReviewScreen),
    Performance: () =>
      import('../mobile/screens/PerformanceScreen').then((m) => m.PerformanceScreen),
    Revision: () => import('../mobile/screens/RevisionScreen').then((m) => m.RevisionScreen),
    DailyStudyPlan: () =>
      import('../mobile/screens/DailyStudyPlanScreen').then((m) => m.DailyStudyPlanScreen),
    Home: () => import('../mobile/screens/SplashScreen').then((m) => m.SplashScreen),
    Exams: () =>
      import('../mobile/screens/ExamSelectionScreen').then((m) => m.ExamSelectionScreen),
    Exam: () =>
      import('../mobile/screens/ExamSelectionScreen').then((m) => m.ExamSelectionScreen),
    Dashboard: () => import('../mobile/screens/SubjectsScreen').then((m) => m.SubjectsScreen),
    MockExamInstructions: () =>
      import('../mobile/screens/MockInstructionsScreen').then((m) => m.MockInstructionsScreen),
    Bookmarks: () => import('../mobile/screens/SubjectsScreen').then((m) => m.SubjectsScreen),
    Settings: () => import('../mobile/screens/SubjectsScreen').then((m) => m.SubjectsScreen),
  };

  try {
    return await loaders[screen]();
  } catch {
    return () => <PlaceholderScreen screen={screen} />;
  }
}

export const ScreenHost: React.FC<{ screen: ScreenName }> = ({ screen }) => {
  const [fallbackToast, setFallbackToast] = useState<string | null>(null);

  const handleStorageMode = useCallback((mode: 'idb' | 'localStorage' | 'memory') => {
    if (mode === 'memory') {
      setFallbackToast("Progress won't be saved in this browser mode");
    }
  }, []);

  return (
    <SafeAreaProvider>
      <ExamProvider>
        <LanguageProvider>
          <AlertHost>
            {fallbackToast && (
              <View style={styles.toast}>
                <Text style={styles.toastText}>⚠️ {fallbackToast}</Text>
              </View>
            )}
            <ScreenInner screen={screen} onStorageModeChecked={handleStorageMode} />
          </AlertHost>
        </LanguageProvider>
      </ExamProvider>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#0f172a',
  },
  toast: {
    backgroundColor: '#78350f',
    paddingVertical: 6,
    paddingHorizontal: 12,
    alignItems: 'center',
  },
  toastText: {
    color: '#fef3c7',
    fontSize: 12,
    fontWeight: '600',
  },
  placeholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  placeholderText: {
    color: '#94a3b8',
    fontSize: 15,
  },
});
