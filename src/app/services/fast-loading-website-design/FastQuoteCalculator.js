'use client';

import { useState } from 'react';
import styles from './page.module.css';

const WhatsAppIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.366-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.941-.708-1.793s.448-1.273.607-1.446c.159-.174.346-.217.462-.217.116 0 .231.001.332.006.107.005.249-.04.39.299.144.347.491 1.2.534 1.287.043.087.072.188.014.303-.058.116-.087.188-.173.289l-.26.303c-.087.087-.178.181-.077.355.101.173.449.741.963 1.2.662.591 1.22.774 1.393.861.173.087.275.072.376-.043.101-.116.433-.506.549-.679.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.044.073.044.419-.1.824z" />
  </svg>
);

const MailIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

export default function FastQuoteCalculator() {
  const [projectType, setProjectType] = useState('New High-Speed Website');
  const [currentSpeed, setCurrentSpeed] = useState('Existing Slow Site (Want it faster)');
  const [pageScope, setPageScope] = useState('1 - 5 Pages');
  const [timeline, setTimeline] = useState('ASAP / Within 1-2 Weeks');
  const [extraDetails, setExtraDetails] = useState('');

  const phone = '923479429415';
  const email = 'haftab285@gmail.com';

  const generateMessage = () => {
    return `Hi! I'm interested in your Fast Loading Website Design Service.
    
📌 Project Type: ${projectType}
⚡ Speed Goal: ${currentSpeed}
📄 Estimated Scope: ${pageScope}
⏳ Desired Timeline: ${timeline}${extraDetails.trim() ? `\n📝 Notes: ${extraDetails.trim()}` : ''}

I'd like to claim my FREE custom homepage design concept.`;
  };

  const encodedMessage = encodeURIComponent(generateMessage());
  const whatsappUrl = `https://wa.me/${phone}?text=${encodedMessage}`;
  const mailtoUrl = `mailto:${email}?subject=${encodeURIComponent(
    `Fast Website Inquiry: ${projectType}`
  )}&body=${encodedMessage}`;

  return (
    <div className={styles.calculator_card}>
      <div className={styles.calculator_header}>
        <div className={styles.calc_badge}>
          <span className={styles.calc_pulse}></span>
          <span>Instant Quote & WhatsApp Connect</span>
        </div>
        <h3 className={styles.calc_title}>Configure Your Fast-Loading Website</h3>
        <p className={styles.calc_desc}>
          Select your requirements below to instantly generate a project brief and send it directly to my WhatsApp or Email for a fast response.
        </p>
      </div>

      <div className={styles.calc_grid}>
        {/* Project Type */}
        <div className={styles.calc_field}>
          <label className={styles.calc_label}>1. What are you looking to build?</label>
          <div className={styles.calc_options_grid}>
            {[
              'New High-Speed Website',
              'Speed Redesign (Revamp Slow Site)',
              'High-Converting Landing Page',
              'Fast E-Commerce / Store',
            ].map((option) => (
              <button
                type="button"
                key={option}
                onClick={() => setProjectType(option)}
                className={`${styles.calc_chip} ${
                  projectType === option ? styles.calc_chip_active : ''
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        {/* Current Speed Goal */}
        <div className={styles.calc_field}>
          <label className={styles.calc_label}>2. Current Situation & Performance Goal</label>
          <div className={styles.calc_options_grid}>
            {[
              'Existing Slow Site (Want it faster)',
              'Brand New Project (Must score 95+)',
              'Losing Google Rankings due to Speed',
              'Need Instant Mobile Load Times',
            ].map((option) => (
              <button
                type="button"
                key={option}
                onClick={() => setCurrentSpeed(option)}
                className={`${styles.calc_chip} ${
                  currentSpeed === option ? styles.calc_chip_active : ''
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        {/* Page Scope & Timeline */}
        <div className={styles.calc_dual_row}>
          <div className={styles.calc_field}>
            <label className={styles.calc_label}>3. Page Scope</label>
            <select
              value={pageScope}
              onChange={(e) => setPageScope(e.target.value)}
              className={styles.calc_select}
            >
              <option value="Single High-Impact Landing Page">Single High-Impact Landing Page</option>
              <option value="1 - 5 Pages (Standard Business)">1 - 5 Pages (Standard Business)</option>
              <option value="6 - 15 Pages (Growth Site)">6 - 15 Pages (Growth Site)</option>
              <option value="15+ Pages / Custom Portal">15+ Pages / Custom Portal</option>
            </select>
          </div>

          <div className={styles.calc_field}>
            <label className={styles.calc_label}>4. Delivery Target</label>
            <select
              value={timeline}
              onChange={(e) => setTimeline(e.target.value)}
              className={styles.calc_select}
            >
              <option value="ASAP / Within 1-2 Weeks">ASAP / Within 1-2 Weeks</option>
              <option value="Within 2-4 Weeks">Within 2-4 Weeks</option>
              <option value="Flexible / Exploring Ideas">Flexible / Exploring Ideas</option>
            </select>
          </div>
        </div>

        {/* Additional Notes */}
        <div className={styles.calc_field}>
          <label className={styles.calc_label}>
            5. Website link or special notes (Optional)
          </label>
          <input
            type="text"
            placeholder="e.g. www.mycurrentsite.com or key features you want"
            value={extraDetails}
            onChange={(e) => setExtraDetails(e.target.value)}
            className={styles.calc_input}
          />
        </div>

        {/* Live Message Preview Box */}
        <div className={styles.calc_preview_box}>
          <div className={styles.calc_preview_header}>
            <span className={styles.calc_preview_badge}>Live Message Preview</span>
            <span className={styles.calc_preview_note}>Zero typing needed when you click below!</span>
          </div>
          <pre className={styles.calc_preview_text}>{generateMessage()}</pre>
        </div>

        {/* Action Buttons */}
        <div className={styles.calc_actions}>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.calc_btn_whatsapp}
            aria-label="Send project brief directly to WhatsApp"
          >
            <WhatsAppIcon size={22} />
            <span>Send to WhatsApp (Fastest Reply)</span>
          </a>

          <a
            href={mailtoUrl}
            className={styles.calc_btn_email}
            aria-label="Send project brief via Email"
          >
            <MailIcon size={20} />
            <span>Send via Email</span>
          </a>
        </div>

        <div className={styles.calc_guarantee}>
          <span>🛡️ 100% Free Homepage Mockup Included</span>
          <span>⚡ No Obligation or Upfront Payment</span>
          <span>💬 Typically replies in &lt; 15 mins</span>
        </div>
      </div>
    </div>
  );
}
