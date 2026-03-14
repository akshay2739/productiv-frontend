'use client';

import { useState } from 'react';
import { Container } from '@/components/ui/Container';
import { Heading, Subheading, Body, Caption } from '@/components/ui/Typography';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { StatCard } from '@/components/ui/StatCard';
import { CalendarStrip } from '@/components/ui/CalendarStrip';
import { SkeletonView } from '@/components/ui/Skeleton';
import { ToastContainer } from '@/components/ui/Toast';
import { useReading } from '@/hooks/useReading';
import { useToast } from '@/hooks/useToast';
import { MESSAGES } from '@/constants/messages';
import { PILLAR_COLORS } from '@/constants/pillars';
import { ReadingViewProps } from './types';

const PAGE_OPTIONS = [
  { value: '10', label: '10' },
  { value: '20', label: '20' },
  { value: '30', label: '30' },
  { value: '50', label: '50' },
  { value: '100', label: '100' },
];

export function ReadingView({ className }: ReadingViewProps) {
  const { stats, isLoading, error, logReading, refetch } = useReading();
  const { toasts, showToast, dismissToast } = useToast();
  const [bookName, setBookName] = useState('');
  const [pages, setPages] = useState('20');
  const [isLogging, setIsLogging] = useState(false);

  if (isLoading) {
    return (
      <Container className={className}>
        <SkeletonView variant="pillar" />
      </Container>
    );
  }

  if (error || !stats) {
    return (
      <Container className={`${className} items-center justify-center min-h-[60vh]`}>
        <span className="text-5xl">⚠️</span>
        <Heading>Something went wrong</Heading>
        <Body className="text-center">Could not load reading data. Please try again.</Body>
        <Button onClick={() => refetch()}>{MESSAGES.COMMON.RETRY}</Button>
      </Container>
    );
  }

  const handleLogReading = async () => {
    if (!bookName.trim()) {
      showToast('Please enter a book name.', 'error');
      return;
    }
    setIsLogging(true);
    try {
      await logReading({
        book_name: bookName.trim(),
        pages: Number(pages),
      });
      showToast('Reading logged! Keep it up.');
      setBookName('');
    } catch {
      showToast('Failed to log reading. Please try again.', 'error');
    } finally {
      setIsLogging(false);
    }
  };

  const isEmpty = stats.total_sessions === 0;

  return (
    <Container className={className}>
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
      <Heading>{MESSAGES.READING.HEADING}</Heading>

      {stats.logged_today ? (
        <Card className="items-center py-[var(--spacing-xl)]" pillarTint="reading">
          <span className="text-4xl">&#10003;</span>
          <Subheading>{MESSAGES.READING.LOGGED_TODAY}</Subheading>
          <Body>Great job! Come back tomorrow to keep your streak.</Body>
        </Card>
      ) : (
        <div className="flex flex-col gap-[var(--spacing-md)]">
          {isEmpty && (
            <Body className="text-center">{MESSAGES.READING.EMPTY_STATE}</Body>
          )}

          <Subheading>{MESSAGES.READING.BOOK_NAME_LABEL}</Subheading>
          <input
            type="text"
            value={bookName}
            onChange={(e) => setBookName(e.target.value)}
            placeholder="Enter book name..."
            className="w-full rounded-xl border border-border bg-bg-secondary px-[var(--spacing-md)] py-[var(--spacing-sm)] text-text-primary placeholder:text-text-disabled outline-none focus:border-[#f39c12] transition-colors"
          />

          <Subheading>{MESSAGES.READING.PAGES_LABEL}</Subheading>
          <div className="flex gap-[var(--spacing-sm)] flex-wrap">
            {PAGE_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                onClick={() => setPages(opt.value)}
                className="rounded-full px-[var(--spacing-md)] py-[var(--spacing-xs)] text-[length:var(--text-sm)] font-medium transition-all border"
                style={
                  pages === opt.value
                    ? {
                        backgroundColor: PILLAR_COLORS.reading,
                        color: '#fff',
                        borderColor: PILLAR_COLORS.reading,
                        boxShadow: `0 2px 8px ${PILLAR_COLORS.reading}40`,
                      }
                    : {
                        backgroundColor: 'transparent',
                        color: 'var(--color-text-secondary)',
                        borderColor: 'var(--color-border-strong)',
                      }
                }
              >
                {opt.label}
              </button>
            ))}
          </div>

          <Button
            pillarColor={PILLAR_COLORS.reading}
            onClick={handleLogReading}
            isLoading={isLogging}
            disabled={!bookName.trim()}
          >
            {MESSAGES.READING.LOG_BUTTON}
          </Button>
        </div>
      )}

      <Subheading>{MESSAGES.READING.STATS_HEADING}</Subheading>
      <div className="grid grid-cols-2 gap-[var(--spacing-md)]">
        <StatCard label={MESSAGES.READING.CURRENT_STREAK} value={stats.current_streak} />
        <StatCard label={MESSAGES.READING.TOTAL_PAGES} value={stats.total_pages} />
        <StatCard label={MESSAGES.READING.LONGEST_STREAK} value={stats.longest_streak} />
        <StatCard label={MESSAGES.READING.TOTAL_SESSIONS} value={stats.total_sessions} />
      </div>

      {stats.books_read.length > 0 && (
        <>
          <Subheading>{MESSAGES.READING.BOOKS_HEADING}</Subheading>
          <div className="flex flex-col gap-[var(--spacing-sm)]">
            {stats.books_read.map((book) => (
              <Card key={book.book_name} pillarTint="reading">
                <Body>{book.book_name}</Body>
                <Caption>{book.total_pages} pages across {book.sessions} sessions</Caption>
              </Card>
            ))}
          </div>
        </>
      )}

      <Subheading>{MESSAGES.COMMON.CALENDAR}</Subheading>
      <CalendarStrip days={stats.calendar_days} pillarColor={PILLAR_COLORS.reading} />
    </Container>
  );
}
