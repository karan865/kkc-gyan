import React, { useEffect, useState } from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export interface AlertButton {
  text: string;
  style?: 'default' | 'cancel' | 'destructive';
  onPress?: () => void;
}

export interface AlertOptions {
  cancelable?: boolean;
}

interface AlertState {
  title: string;
  message?: string;
  buttons: AlertButton[];
  cancelable: boolean;
}

type AlertListener = (state: AlertState | null) => void;
let listener: AlertListener | null = null;
const pendingQueue: AlertState[] = [];

export function appAlert(
  title: string,
  message?: string,
  buttons?: AlertButton[],
  options?: AlertOptions
): void {
  const normalized: AlertState = {
    title,
    message,
    buttons:
      buttons && buttons.length > 0
        ? buttons
        : [{ text: 'OK', style: 'default' }],
    cancelable: options?.cancelable !== false,
  };
  if (listener) {
    listener(normalized);
  } else {
    pendingQueue.push(normalized);
  }
}

export const AlertHost: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const [alertState, setAlertState] = useState<AlertState | null>(null);

  useEffect(() => {
    listener = (next) => setAlertState(next);
    if (pendingQueue.length > 0) {
      setAlertState(pendingQueue.shift() || null);
    }
    return () => {
      listener = null;
    };
  }, []);

  useEffect(() => {
    if (!alertState) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && alertState.cancelable) {
        const cancelBtn = alertState.buttons.find((b) => b.style === 'cancel');
        setAlertState(null);
        cancelBtn?.onPress?.();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [alertState]);

  const handlePress = (btn: AlertButton) => {
    setAlertState(null);
    btn.onPress?.();
  };

  return (
    <>
      {children}
      <Modal
        visible={Boolean(alertState)}
        transparent
        animationType="fade"
        onRequestClose={() => {
          if (alertState?.cancelable) {
            const cancelBtn = alertState.buttons.find((b) => b.style === 'cancel');
            setAlertState(null);
            cancelBtn?.onPress?.();
          }
        }}
      >
        <View style={styles.overlay}>
          <View style={styles.card}>
            <Text style={styles.title}>{alertState?.title}</Text>
            {!!alertState?.message && (
              <Text style={styles.message}>{alertState.message}</Text>
            )}
            <View style={styles.buttonRow}>
              {alertState?.buttons.map((btn, idx) => {
                const isCancel = btn.style === 'cancel';
                const isDestructive = btn.style === 'destructive';
                return (
                  <TouchableOpacity
                    key={idx}
                    activeOpacity={0.8}
                    onPress={() => handlePress(btn)}
                    style={[
                      styles.btn,
                      isCancel
                        ? styles.btnCancel
                        : isDestructive
                          ? styles.btnDestructive
                          : styles.btnPrimary,
                    ]}
                  >
                    <Text
                      style={[
                        styles.btnText,
                        isCancel && styles.btnCancelText,
                      ]}
                    >
                      {btn.text}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(6, 10, 20, 0.78)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  card: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: '#131d33',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#334155',
    padding: 22,
  },
  title: {
    fontSize: 18,
    fontWeight: '800',
    color: '#ffffff',
    marginBottom: 8,
  },
  message: {
    fontSize: 14,
    color: '#cbd5e1',
    lineHeight: 20,
    marginBottom: 20,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    flexWrap: 'wrap',
    gap: 10,
  },
  btn: {
    minHeight: 42,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnPrimary: {
    backgroundColor: '#4f46e5',
  },
  btnDestructive: {
    backgroundColor: '#ef4444',
  },
  btnCancel: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#475569',
  },
  btnText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '700',
  },
  btnCancelText: {
    color: '#cbd5e1',
  },
});
