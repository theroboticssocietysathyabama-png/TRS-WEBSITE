import { useEffect, useRef, useState } from 'react';
import { fetchRecruitmentStatus, updateRecruitmentStatus } from '../services/website/websiteService';

export interface RecruitmentStatusMessage {
  text: string;
  type: 'success' | 'error';
}

interface UseRecruitmentStatusOptions {
  loadErrorText?: string;
  updateErrorText?: string;
  autoClearSuccessMs?: number;
  autoClearErrorMs?: number;
}

/**
 * Shared state and toggle controller for global recruitment intake status.
 */
export function useRecruitmentStatus(options: UseRecruitmentStatusOptions = {}) {
  const {
    loadErrorText = 'Failed to verify recruitment status.',
    updateErrorText = 'Failed to update recruitment status.',
    autoClearSuccessMs,
    autoClearErrorMs,
  } = options;

  const [isOpen, setIsOpen] = useState(false);
  const [initLoading, setInitLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [statusMessage, setStatusMessage] = useState<RecruitmentStatusMessage | null>(null);
  const timerRef = useRef<number | null>(null);
  const mountedRef = useRef(true);

  const clearScheduledTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => {
    mountedRef.current = true;
    let active = true;
    fetchRecruitmentStatus()
      .then((res) => {
        if (!active) return;
        setIsOpen(Boolean(res.isOpen));
        setLoadError(false);
      })
      .catch((err: unknown) => {
        if (!active) return;
        setLoadError(true);
        setStatusMessage({
          text: err instanceof Error && err.message ? err.message : loadErrorText,
          type: 'error',
        });
      })
      .finally(() => {
        if (active) setInitLoading(false);
      });

    return () => {
      active = false;
      mountedRef.current = false;
      clearScheduledTimer();
    };
  }, [loadErrorText]);

  const toggleStatus = async () => {
    if (initLoading || updating || loadError) return;
    const next = !isOpen;
    clearScheduledTimer();
    setUpdating(true);
    setStatusMessage(null);
    try {
      const res = await updateRecruitmentStatus(next);
      if (!mountedRef.current) return;
      setIsOpen(next);
      setStatusMessage({
        text: res.message || `Recruitment is now ${next ? 'OPEN' : 'CLOSED'}`,
        type: 'success',
      });
      if (autoClearSuccessMs) {
        timerRef.current = window.setTimeout(() => {
          if (mountedRef.current) setStatusMessage(null);
        }, autoClearSuccessMs);
      }
    } catch (err: unknown) {
      if (!mountedRef.current) return;
      setStatusMessage({
        text: err instanceof Error && err.message ? err.message : updateErrorText,
        type: 'error',
      });
      if (autoClearErrorMs) {
        timerRef.current = window.setTimeout(() => {
          if (mountedRef.current) setStatusMessage(null);
        }, autoClearErrorMs);
      }
    } finally {
      if (mountedRef.current) setUpdating(false);
    }
  };

  return {
    isOpen,
    initLoading,
    loadError,
    updating,
    statusMessage,
    toggleStatus,
  };
}
