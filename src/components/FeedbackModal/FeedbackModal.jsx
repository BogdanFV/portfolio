import { useEffect, useId } from 'react';
import publicAsset from '../../utils/publicAsset';
import { playPressSound, uiSoundProps } from '../../utils/uiSound';
import './FeedbackModal.scss';

const FeedbackModal = ({ open, labels, onClose }) => {
  const titleId = useId();

  useEffect(() => {
    if (!open) return undefined;

    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        playPressSound();
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const close = () => {
    playPressSound();
    onClose();
  };

  const sendMail = () => {
    playPressSound();
    window.location.href = `mailto:${labels.to}`;
    onClose();
  };

  const sendTelegram = () => {
    playPressSound();
    window.open(labels.telegramUrl, '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <div className="feedback-modal" role="presentation" onClick={close}>
      <div
        className="feedback-modal__dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(event) => event.stopPropagation()}
      >
        <header className="feedback-modal__header">
          <div className="feedback-modal__carrier">
            <img
              className="feedback-modal__mark"
              src={publicAsset('/feedback-mark.png')}
              alt=""
              aria-hidden="true"
              width={28}
              height={30}
            />
            <span>{labels.carrier}</span>
          </div>
          <div className="feedback-modal__heading">
            <span id={titleId}>{labels.title}</span>
            <svg className="feedback-modal__mail-icon" viewBox="0 0 28 20" aria-hidden="true">
              <rect x="1.25" y="3.1" width="25.5" height="13.8" rx="1.1" />
              <path d="M1.7 4.05 14 11.35 26.3 4.05" />
              <path d="M22.2 14.2h3.4M23.9 12.5v3.4" />
            </svg>
          </div>
        </header>

        <div className="feedback-modal__form">
          <div className="feedback-modal__body">
            <p className="feedback-modal__intro">{labels.intro}</p>
          </div>

          <div className="feedback-modal__actions">
            <button type="button" className="feedback-modal__button" onClick={sendMail} {...uiSoundProps}>
              {labels.mail}
            </button>
            <button
              type="button"
              className="feedback-modal__button"
              onClick={sendTelegram}
              {...uiSoundProps}
            >
              {labels.telegram}
            </button>
            <button
              type="button"
              className="feedback-modal__button feedback-modal__button--back"
              onClick={close}
              {...uiSoundProps}
            >
              {labels.back}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeedbackModal;
