'use client';

import { useId, useState } from 'react';
import { useTranslations } from 'next-intl';

export default function OptionalMap({
  src,
  title,
  className,
  frameClassName,
}: {
  src: string;
  title: string;
  className?: string;
  frameClassName: string;
}) {
  const t = useTranslations('privacy.map');
  const [visible, setVisible] = useState(false);
  const panelId = useId();
  const noticeId = useId();

  return (
    <div className={className}>
      <p id={noticeId} className="px-4 pt-4 text-sm text-[var(--text-secondary)]">{t('notice')}</p>
      <button
        type="button"
        aria-controls={panelId}
        aria-describedby={noticeId}
        aria-expanded={visible}
        onClick={() => setVisible(!visible)}
        className="m-4 rounded-full border border-[var(--border-color)] bg-[var(--card-bg)] px-4 py-2 text-sm font-semibold text-[var(--text-primary)] hover:underline"
      >
        {t(visible ? 'hide' : 'show')}
      </button>
      <div id={panelId} hidden={!visible}>
        {visible && (
          <iframe
            src={src}
            title={title}
            className={frameClassName}
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        )}
      </div>
    </div>
  );
}
