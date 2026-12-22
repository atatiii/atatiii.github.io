import { useEffect, useRef } from "react";
import { useLanguage } from "../../i18n/LanguageContext";
import { playClick, playOpen } from "../../lib/sfx";

export interface LightboxProps {
  readonly open: boolean;
  readonly src: string;
  readonly alt: string;
  readonly caption?: string;
  readonly onClose: () => void;
}

export function Lightbox({ open, src, alt, caption, onClose }: LightboxProps) {
  const { t } = useLanguage();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      previousFocusRef.current =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;
      if (!dialog.open) {
        dialog.showModal();
        playOpen();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  const handleClose = () => {
    onClose();
    const prev = previousFocusRef.current;
    if (prev && prev.isConnected) {
      prev.focus();
    }
    previousFocusRef.current = null;
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={handleClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) {
          playClick();
          dialogRef.current?.close();
        }
      }}
      aria-label={caption || alt}
      className="pixel-reveal m-auto max-h-[92dvh] max-w-[min(94vw,1280px)] border-4 border-ink bg-page p-0 text-ink backdrop:bg-ink-pure/85"
    >
      <div className="flex items-center justify-between gap-4 border-b-2 border-ink bg-soft px-4 py-3">
        <p className="truncate text-sm font-bold text-ink">{caption || alt}</p>
        <button
          type="button"
          onClick={() => {
            playClick();
            dialogRef.current?.close();
          }}
          aria-label={t.projectDetail.lightboxClose}
          className="pixel-frame pixel-lift flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center bg-page text-lg font-extrabold leading-none text-ink"
        >
          <span aria-hidden="true">×</span>
        </button>
      </div>

      <figure className="overflow-auto bg-ink-pure p-3 sm:p-5">
        {open && (
          <img
            src={src}
            alt={alt}
            className="mx-auto max-h-[76dvh] w-auto max-w-full object-contain"
          />
        )}
      </figure>
    </dialog>
  );
}
