import * as React from 'react';
import { ExamProvider } from '../../mobile/context/ExamContext';
import { LanguageProvider } from '../../mobile/context/LanguageContext';
import { ThemeProvider } from './ThemeProvider';
import { PrefsProvider } from './PrefsProvider';
import { ConfirmProvider } from './ConfirmProvider';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Toaster } from '@/components/ui/sonner';
import { StorageBanner } from '../layout/StorageBanner';

interface SiteProvidersProps {
  children: React.ReactNode;
}

export function SiteProviders({ children }: SiteProvidersProps) {
  return (
    <ThemeProvider>
      <PrefsProvider>
        <ExamProvider>
          <LanguageProvider>
            <ConfirmProvider>
              <TooltipProvider delayDuration={200}>
                <StorageBanner />
                {children}
                <Toaster position="bottom-right" richColors />
              </TooltipProvider>
            </ConfirmProvider>
          </LanguageProvider>
        </ExamProvider>
      </PrefsProvider>
    </ThemeProvider>
  );
}
