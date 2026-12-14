import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { profile } from '../data/portfolio';
import { useScrollLock } from '../hooks/smoothScroll';
import { useMedia } from '../hooks/useMedia';
import { EASE } from './fx';
import { ResumeSheet } from './ResumeViewer';

type Props = {
  title?: string;
  pdfUrl?: string;
  downloadName?: string;
  showSheetOnMobile?: boolean;
  onClose: () => void;
};

export default function ResumeModal({
  title = 'The Full Story — CV',
  pdfUrl = profile.resumePdf,
  downloadName = profile.resumeFilename,
  showSheetOnMobile = true,
  onClose,
}: Props) {
  useScrollLock(true);
  const small = useMedia('(max-width: 767px)');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[140] flex flex-col bg-black/90 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div className="gutter flex h-16 shrink-0 items-center justify-between gap-3 pt-[env(safe-area-inset-top)]">
        <p className="truncate font-display text-2xl tracking-wide text-bone">{title}</p>
        <div className="flex items-center gap-2">
          <a href={pdfUrl} target="_blank" rel="noreferrer" className="hidden rounded-md border border-white/20 px-3 py-2 text-xs font-semibold text-bone transition hover:border-bone sm:inline-block">
            Open Tab ↗
          </a>
          <a href={pdfUrl} download={downloadName} className="rounded-md bg-bone px-4 py-2 text-xs font-bold text-ink">
            ⤓ Download PDF
          </a>
          <button type="button" onClick={onClose} aria-label="Close document" data-cursor="close" className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-bone hover:bg-white/20">
            ✕
          </button>
        </div>
      </div>
      <motion.div
        className="gutter flex-1 pb-6"
        initial={{ opacity: 0, y: 40, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: EASE }}
      >
        {small ? (
          <div data-lenis-prevent className="h-full overflow-y-auto">
            {showSheetOnMobile && <ResumeSheet />}
            <a href={pdfUrl} target="_blank" rel="noreferrer" className="glass mt-4 flex min-h-12 items-center justify-center rounded-md text-sm font-semibold text-bone">
              Open PDF in browser ↗
            </a>
          </div>
        ) : (
          <iframe title={title} src={`${pdfUrl}#view=FitH`} className="h-full w-full rounded-xl bg-white" />
        )}
      </motion.div>
    </motion.div>
  );
}
