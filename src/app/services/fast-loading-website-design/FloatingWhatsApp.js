'use client';

import { useState, useEffect } from 'react';
import styles from './page.module.css';

const WhatsAppIcon = ({ size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.366-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.941-.708-1.793s.448-1.273.607-1.446c.159-.174.346-.217.462-.217.116 0 .231.001.332.006.107.005.249-.04.39.299.144.347.491 1.2.534 1.287.043.087.072.188.014.303-.058.116-.087.188-.173.289l-.26.303c-.087.087-.178.181-.077.355.101.173.449.741.963 1.2.662.591 1.22.774 1.393.861.173.087.275.072.376-.043.101-.116.433-.506.549-.679.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.044.073.044.419-.1.824z" />
  </svg>
);

export default function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 250);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const defaultMsg = encodeURIComponent(
    'Hi! I saw your Fast Loading Website Design service and would like to claim a free homepage mockup.'
  );

  return (
    <div className={`${styles.floating_wa_wrap} ${visible ? styles.floating_wa_show : ''}`}>
      <a
        href={`https://wa.me/923479429415?text=${defaultMsg}`}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.floating_wa_btn}
        aria-label="Chat on WhatsApp"
      >
        <span className={styles.floating_wa_icon}>
          <WhatsAppIcon size={28} />
        </span>
        <span className={styles.floating_wa_text}>
          <span className={styles.floating_wa_online}></span>
          <span>Chat on WhatsApp</span>
        </span>
      </a>
    </div>
  );
}
