import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Modal,
  ActivityIndicator,
  type LayoutChangeEvent,
} from 'react-native';
import type { OnboardingScreenProps } from '../navigation/types';
import { getCachedHierarchy, getCachedManifest, loadHierarchy, loadManifest } from '../../engine/data';

interface Slide {
  id: string;
  badge: string;
  badgeColor: string;
  badgeBg: string;
  icon: string;
  title: string;
  description: string;
  pills: string[];
}

const SLIDES: Slide[] = [
  {
    id: '1',
    badge: '📚 Authentic Question Bank',
    badgeColor: '#60a5fa',
    badgeBg: 'rgba(59, 130, 246, 0.15)',
    icon: '🎯',
    title: 'Premium\nQuestions Bank',
    description:
      'Master SSC CGL, JPSC and more with authentic PYQs, shortcut formulas, and instant step-by-step explanations.',
    pills: ['📐 Quant & Reasoning', '📖 English & GS', '🗺️ State Specific GK'],
  },
  {
    id: '2',
    badge: '⏱️ Real Exam Simulation',
    badgeColor: '#fbbf24',
    badgeBg: 'rgba(245, 158, 11, 0.15)',
    icon: '🏆',
    title: 'Real Exam Mock\nSimulator',
    description:
      'Experience the real exam pressure with actual countdown timers, official marking schemes, and exact question palettes.',
    pills: ['⚡ Real Time Limits', '📊 Instant Scorecard', '🔍 Step-by-Step Review'],
  },
  {
    id: '3',
    badge: '📈 AI Study Engine',
    badgeColor: '#34d399',
    badgeBg: 'rgba(16, 185, 129, 0.15)',
    icon: '🔥',
    title: 'Smart Weakness\nTracker & Streaks',
    description:
      'Target low-accuracy topics automatically. Build unbroken daily study streaks and monitor your average solving speed.',
    pills: ['🎯 Weak Area Focus', '🔥 5-Day Study Streaks', '⏱️ Speed Tracking'],
  },
  {
    id: '4',
    badge: '🚀 Your Preparation Toolkit',
    badgeColor: '#c084fc',
    badgeBg: 'rgba(192, 132, 252, 0.15)',
    icon: '🌟',
    title: 'Ready to Ace\nYour Exams?',
    description:
      'Thousands of questions, topic tests, full-length mocks, and bookmark revisions are ready for you. Let’s begin!',
    pills: ['✅ Multi-Exam Ready', '📱 Offline-Friendly', '💡 100% Free Practice'],
  },
];

const MOTIVATIONAL_QUOTES = [
  'Consistency is the DNA of mastery. Preparing your test arena...',
  'Loading bilingual explanations…',
  'Setting up your mock test arena…',
  'Every question solved brings you closer to your dream post...',
  'Almost ready! Loading subjects and exam simulation modules...',
];

export const OnboardingScreen: React.FC<OnboardingScreenProps> = ({ navigation }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isWarmingUp, setIsWarmingUp] = useState(false);
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [totalQuestionsCount, setTotalQuestionsCount] = useState<number | null>(
    () => getCachedManifest()?.totalQuestions ?? null
  );
  const [containerWidth, setContainerWidth] = useState<number>(() =>
    typeof window !== 'undefined' ? Math.min(window.innerWidth, 520) : 400
  );
  const dragStartXRef = useRef<number | null>(null);

  useEffect(() => {
    loadManifest()
      .then((m) => setTotalQuestionsCount(m.totalQuestions))
      .catch(() => {});
    loadHierarchy().catch(() => {});
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (isWarmingUp) return;
      if (e.key === 'ArrowRight') {
        setCurrentIndex((prev) => Math.min(SLIDES.length - 1, prev + 1));
      } else if (e.key === 'ArrowLeft') {
        setCurrentIndex((prev) => Math.max(0, prev - 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isWarmingUp]);

  useEffect(() => {
    if (!isWarmingUp) return;
    const interval = setInterval(() => {
      setQuoteIndex((prev) => (prev + 1) % MOTIVATIONAL_QUOTES.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [isWarmingUp]);

  const handleLayout = (e: LayoutChangeEvent) => {
    const w = e.nativeEvent.layout.width;
    if (w > 0 && Math.abs(w - containerWidth) > 1) {
      setContainerWidth(w);
    }
  };

  const handleGetStarted = async () => {
    if (getCachedHierarchy()) {
      navigation.replace('ExamSelection');
      return;
    }

    setIsWarmingUp(true);
    try {
      await loadHierarchy();
    } catch {
      // ExamSelection will proceed and Home handles retry if offline
    } finally {
      setIsWarmingUp(false);
      navigation.replace('ExamSelection');
    }
  };

  const handleNext = () => {
    if (currentIndex < SLIDES.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      handleGetStarted();
    }
  };

  const isLastSlide = currentIndex === SLIDES.length - 1;

  return (
    <View style={styles.container} onLayout={handleLayout}>
      <StatusBar barStyle="light-content" />

      {/* Top Header: App Name & Skip */}
      <View style={styles.topBar}>
        <Text style={styles.brandTitle}>🎯 Exam Prep</Text>
        {!isLastSlide ? (
          <TouchableOpacity
            onPress={handleGetStarted}
            hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
            accessibilityRole="button"
            accessibilityLabel="Skip onboarding"
          >
            <Text style={styles.skipText}>Skip</Text>
          </TouchableOpacity>
        ) : (
          <View style={{ width: 40 }} />
        )}
      </View>

      {/* Slide Carousel (pointer/touch swipe + keyboard arrows + dots) */}
      <div
        style={{
          flex: 1,
          overflow: 'hidden',
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          touchAction: 'pan-y',
          userSelect: 'none',
        }}
        onPointerDown={(e) => {
          dragStartXRef.current = e.clientX;
        }}
        onPointerUp={(e) => {
          if (dragStartXRef.current === null) return;
          const dx = e.clientX - dragStartXRef.current;
          dragStartXRef.current = null;
          if (dx < -45 && currentIndex < SLIDES.length - 1) {
            setCurrentIndex((i) => i + 1);
          } else if (dx > 45 && currentIndex > 0) {
            setCurrentIndex((i) => i - 1);
          }
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            width: `${SLIDES.length * containerWidth}px`,
            transform: `translateX(-${currentIndex * containerWidth}px)`,
            transition: 'transform 280ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          {SLIDES.map((item) => (
            <View key={item.id} style={[styles.slide, { width: containerWidth }]}>
              <View style={styles.cardContainer}>
                <View style={[styles.badgeContainer, { backgroundColor: item.badgeBg }]}>
                  <Text style={[styles.badgeText, { color: item.badgeColor }]}>{item.badge}</Text>
                </View>

                <View style={styles.iconCircle}>
                  <Text style={styles.largeIcon}>{item.icon}</Text>
                </View>

                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.description}>{item.description}</Text>

                <View style={styles.pillsContainer}>
                  {item.pills.map((pill, i) => (
                    <View key={i} style={styles.pill}>
                      <Text style={styles.pillText}>{pill}</Text>
                    </View>
                  ))}
                </View>
              </View>
            </View>
          ))}
        </div>
      </div>

      {/* Bottom Footer: Dots & Next/Get Started Button */}
      <View style={styles.footer}>
        <View style={styles.dotsContainer}>
          {SLIDES.map((_, i) => (
            <TouchableOpacity
              key={i}
              onPress={() => setCurrentIndex(i)}
              activeOpacity={0.8}
              accessibilityRole="button"
              accessibilityLabel={`Slide ${i + 1}`}
            >
              <View
                style={[
                  styles.dot,
                  currentIndex === i ? styles.activeDot : styles.inactiveDot,
                ]}
              />
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          style={[styles.actionButton, isLastSlide ? styles.getStartedButton : styles.nextButton]}
          onPress={handleNext}
          activeOpacity={0.85}
        >
          <Text style={styles.actionButtonText}>
            {isLastSlide ? 'Get Started 🚀' : 'Next →'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Local Question Bank Loading Modal (only if hierarchy not yet ready) */}
      <Modal visible={isWarmingUp} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.warmUpCard}>
            <View style={styles.warmUpIconBadge}>
              <Text style={{ fontSize: 36 }}>⚡</Text>
            </View>

            <Text style={styles.warmUpTitle}>Loading Question Bank</Text>
            <Text style={styles.warmUpSubtitle}>
              Preparing subjects, topics and mock tests…
            </Text>

            <View style={styles.spinnerContainer}>
              <ActivityIndicator size="large" color="#6366f1" />
            </View>

            <View style={styles.quoteBox}>
              <Text style={styles.quoteText}>💡 {MOTIVATIONAL_QUOTES[quoteIndex]}</Text>
            </View>

            <Text style={styles.warmUpFootnote}>
              {totalQuestionsCount
                ? `Loading ${totalQuestionsCount.toLocaleString()} questions & mock simulators...`
                : 'Loading questions & mock simulators...'}
            </Text>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0f1d',
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 32,
    paddingBottom: 16,
  },
  brandTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#94a3b8',
    letterSpacing: 0.5,
  },
  skipText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#818cf8',
  },
  slide: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  cardContainer: {
    width: '100%',
    backgroundColor: '#131d33',
    borderRadius: 28,
    borderWidth: 1,
    borderColor: '#1e293b',
    paddingVertical: 32,
    paddingHorizontal: 24,
    alignItems: 'center',
    shadowColor: '#4f46e5',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.25,
    shadowRadius: 24,
    elevation: 10,
  },
  badgeContainer: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 20,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  iconCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#1e293b',
    borderWidth: 1.5,
    borderColor: '#334155',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  largeIcon: {
    fontSize: 44,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#ffffff',
    textAlign: 'center',
    lineHeight: 34,
    marginBottom: 14,
  },
  description: {
    fontSize: 14.5,
    color: '#94a3b8',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 24,
    paddingHorizontal: 8,
  },
  pillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
  },
  pill: {
    backgroundColor: '#1e293b',
    borderWidth: 1,
    borderColor: '#334155',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
  },
  pillText: {
    color: '#cbd5e1',
    fontSize: 12,
    fontWeight: '600',
  },
  footer: {
    paddingHorizontal: 24,
    paddingBottom: 32,
    paddingTop: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dotsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dot: {
    height: 8,
    borderRadius: 4,
  },
  activeDot: {
    width: 26,
    backgroundColor: '#6366f1',
  },
  inactiveDot: {
    width: 8,
    backgroundColor: '#334155',
  },
  actionButton: {
    paddingHorizontal: 28,
    paddingVertical: 14,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  nextButton: {
    backgroundColor: '#4f46e5',
  },
  getStartedButton: {
    backgroundColor: '#10b981',
  },
  actionButtonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '700',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(5, 10, 20, 0.85)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  warmUpCard: {
    width: '100%',
    maxWidth: 420,
    backgroundColor: '#131d33',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#334155',
    padding: 28,
    alignItems: 'center',
  },
  warmUpIconBadge: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: '#1e293b',
    borderWidth: 1,
    borderColor: '#475569',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 18,
  },
  warmUpTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#ffffff',
    marginBottom: 8,
    textAlign: 'center',
  },
  warmUpSubtitle: {
    fontSize: 13,
    color: '#94a3b8',
    textAlign: 'center',
    lineHeight: 19,
    marginBottom: 20,
  },
  spinnerContainer: {
    marginVertical: 12,
  },
  quoteBox: {
    backgroundColor: '#1e293b',
    borderWidth: 1,
    borderColor: '#334155',
    borderRadius: 14,
    padding: 14,
    width: '100%',
    marginTop: 10,
    marginBottom: 14,
  },
  quoteText: {
    fontSize: 13,
    color: '#cbd5e1',
    fontStyle: 'italic',
    textAlign: 'center',
    lineHeight: 18,
  },
  warmUpFootnote: {
    fontSize: 11,
    color: '#64748b',
    fontWeight: '500',
  },
});
