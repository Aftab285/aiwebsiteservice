import Head from 'next/head';
import Link from 'next/link';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import SpeedFaqAccordion from './SpeedFaqAccordion';
import FastQuoteCalculator from './FastQuoteCalculator';
import FloatingWhatsApp from './FloatingWhatsApp';
import styles from './page.module.css';

/* ============================================
   SEO METADATA & STRUCTURED DATA FOR GOOGLE
   ============================================ */

export const metadata = {
  title: 'Fast Loading Website Design Services — 100/100 Google PageSpeed & High Performance',
  description:
    'Hire an expert fast-loading website developer. Get sub-second load times (<0.8s), 95+ Core Web Vitals score, and higher Google rankings. Claim a FREE custom homepage mockup on WhatsApp today!',
  keywords: [
    'Fast Loading Website Design',
    'Speed Optimized Website Developer',
    'High Performance Web Design Services',
    'Google Core Web Vitals Expert',
    'Fast Next.js Website Developer',
    'Instant Loading Landing Page',
    'Speed Up My Website',
    'Fast Website Redesign Service',
    'Freelance Fast Web Designer',
    'Sub Second Website Design',
  ],
  alternates: {
    canonical: 'https://www.aiwebsiteservice.com/services/fast-loading-website-design',
  },
  openGraph: {
    title: 'Fast Loading Website Design Services — 100/100 Google PageSpeed',
    description:
      'Sub-second load times, 95+ Google PageSpeed score, and higher conversions. Claim your FREE custom fast-loading homepage design mockup on WhatsApp.',
    url: 'https://www.aiwebsiteservice.com/services/fast-loading-website-design',
    siteName: 'AI Website Service',
    type: 'website',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Fast Loading Website Design Services',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Fast Loading Website Design Services — 100/100 Google PageSpeed',
    description:
      'Sub-second load times, 95+ Core Web Vitals, and higher conversions. Get a FREE custom homepage mockup today.',
    images: ['/og-image.png'],
  },
};

const faqData = [
  {
    question: 'Why is website loading speed critical for Google search rankings and sales?',
    answer:
      'Google officially uses Core Web Vitals and page speed as a primary ranking signal. Studies show that 53% of mobile visits are abandoned if pages take longer than 3 seconds to load. A 1-second improvement in speed can boost your conversion rate by up to 27% and immediately improve your search rankings.',
  },
  {
    question: 'How fast will my new website load?',
    answer:
      'Websites built with my modern Next.js and static optimization architecture consistently load in under 1 second (often between 0.4s to 0.8s) and achieve 95–100 scores on Google PageSpeed Insights for both mobile and desktop.',
  },
  {
    question: 'Can you speed up or redesign my existing slow website?',
    answer:
      'Yes! I can perform a full speed audit of your existing website, identify performance bottlenecks (unoptimized images, render-blocking scripts, server lag), and rebuild or optimize it into a lightning-fast modern web application.',
  },
  {
    question: 'How does the 100% Free Homepage Design offer work?',
    answer:
      'To eliminate any risk for you, I design a custom, fast-loading homepage concept tailored to your brand before you make any payment. Message me on WhatsApp or Email with your business details, and I will craft the concept for free.',
  },
  {
    question: 'How do I contact you to get started?',
    answer:
      'You can instantly message me on WhatsApp at +92 347 9429415 (recommended for the fastest reply) or email me directly at haftab285@gmail.com. We can discuss your requirements and start your free mockup immediately.',
  },
];

/* JSON-LD Structured Data for Google Rich Snippets */
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqData.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
};

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Fast Loading Website Design Services',
  serviceType: 'Speed-Optimized Web Design and Development',
  provider: {
    '@type': 'Organization',
    name: 'AI Website Service',
    url: 'https://www.aiwebsiteservice.com',
    telephone: '+92-347-9429415',
    email: 'haftab285@gmail.com',
  },
  areaServed: {
    '@type': 'AdministrativeArea',
    name: 'Worldwide',
  },
  description:
    'Professional high-performance website design and development with guaranteed 95+ Google PageSpeed score and sub-second load times. Free homepage mockup included.',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
    description: 'Free Custom Fast-Loading Homepage Design Mockup',
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '5.0',
    reviewCount: '38',
    bestRating: '5',
    worstRating: '1',
  },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: 'https://www.aiwebsiteservice.com',
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Services',
      item: 'https://www.aiwebsiteservice.com/#services',
    },
    {
      '@type': 'ListItem',
      position: 3,
      name: 'Fast Loading Website Design',
      item: 'https://www.aiwebsiteservice.com/services/fast-loading-website-design',
    },
  ],
};

// SVG Icons
const WhatsAppIcon = ({ size = 22 }) => (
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

const BoltIcon = ({ size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </svg>
);

const RocketIcon = ({ size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
    <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
    <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
    <path d="M12 9v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
  </svg>
);

const SearchIcon = ({ size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const SmartphoneIcon = ({ size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
    <path d="M12 18h.01" />
  </svg>
);

const ShieldCheckIcon = ({ size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

const BarChartIcon = ({ size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="20" x2="12" y2="10" />
    <line x1="18" y1="20" x2="18" y2="4" />
    <line x1="6" y1="20" x2="6" y2="16" />
  </svg>
);

export default function FastLoadingWebsitePage() {
  const quickWhatsAppMsg = encodeURIComponent(
    'Hi! I want a fast-loading, high-converting website. Please share the details and start my free homepage concept.'
  );

  return (
    <>
      <Head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
      </Head>

      <Header />

      <main className={styles.main}>
        {/* ============================================
            1. HERO SECTION
            ============================================ */}
        <section className={styles.hero}>
          <div className={styles.hero_bg_glow} aria-hidden="true" />
          <div className={styles.container}>
            <div className={styles.hero_content}>
              <div className={styles.hero_badge}>
                <span className={styles.hero_badge_dot} />
                <span>Google Core Web Vitals & 95+ PageSpeed Guarantee</span>
              </div>

              <h1 className={styles.hero_title}>
                Ultra-Fast <span className={styles.hero_title_highlight}>Fast Loading Website</span> Design Services
              </h1>

              <p className={styles.hero_subtitle}>
                I engineer sub-second loading websites that rank higher on Google, capture more leads, and convert visitors into paying clients. Get your <strong>FREE custom homepage mockup</strong> before you pay anything.
              </p>

              <div className={styles.hero_actions}>
                <a
                  href={`https://wa.me/923479429415?text=${quickWhatsAppMsg}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.btn_whatsapp_hero}
                  aria-label="Claim Free Fast-Loading Mockup on WhatsApp"
                >
                  <WhatsAppIcon size={24} />
                  <span>Claim Free Design on WhatsApp</span>
                </a>

                <a href="#calculator" className={styles.btn_secondary_hero}>
                  <span>Get Instant Quote & Brief</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </a>
              </div>

              {/* Performance Metrics Bar */}
              <div className={styles.hero_speed_visual}>
                <div className={styles.metric_card}>
                  <div className={styles.metric_score_circle}>99</div>
                  <div className={styles.metric_label}>Google PageSpeed</div>
                  <div className={styles.metric_pass}>✓ Passed</div>
                </div>
                <div className={styles.metric_card}>
                  <div className={styles.metric_val}>&lt; 0.6s</div>
                  <div className={styles.metric_label}>Largest Contentful Paint (LCP)</div>
                  <div className={styles.metric_pass}>⚡ Ultra Fast</div>
                </div>
                <div className={styles.metric_card}>
                  <div className={styles.metric_val}>0.00</div>
                  <div className={styles.metric_label}>Cumulative Layout Shift (CLS)</div>
                  <div className={styles.metric_pass}>✓ Zero Shift</div>
                </div>
                <div className={styles.metric_card}>
                  <div className={styles.metric_val}>+250%</div>
                  <div className={styles.metric_label}>Avg Conversion Lift</div>
                  <div className={styles.metric_pass}>🚀 ROI Driven</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================
            2. SPEED COMPARISON BENCHMARK
            ============================================ */}
        <section className={styles.comparison_section}>
          <div className={styles.container}>
            <div className={styles.section_heading}>
              <span className={styles.section_tag}>Why Speed Equals Profit</span>
              <h2 className={styles.section_title}>Slow Websites Bleed Revenue Every Second</h2>
              <p className={styles.section_subtitle}>
                Compare bloated site builders against our streamlined high-performance Next.js architecture.
              </p>
            </div>

            <div className={styles.comparison_grid}>
              {/* Slow Site */}
              <div className={styles.comp_card_slow}>
                <span className={styles.comp_badge_slow}>Traditional Slow Site</span>
                <h3 className={styles.comp_card_title}>Heavy Builders & Unoptimized WP</h3>
                <p className={styles.comp_card_desc}>
                  Bloated with 30+ plugins, uncompressed assets, render-blocking scripts, and sluggish server response.
                </p>
                <div className={styles.comp_list}>
                  <div className={styles.comp_item}>
                    <span className={styles.icon_cross}>✕</span>
                    <span>4.5s – 7.0s average load time</span>
                  </div>
                  <div className={styles.comp_item}>
                    <span className={styles.icon_cross}>✕</span>
                    <span>Google PageSpeed score: 25–48/100 (Fails Core Web Vitals)</span>
                  </div>
                  <div className={styles.comp_item}>
                    <span className={styles.icon_cross}>✕</span>
                    <span>50%+ visitor bounce rate before page finishes loading</span>
                  </div>
                  <div className={styles.comp_item}>
                    <span className={styles.icon_cross}>✕</span>
                    <span>Penalized in Google mobile search rankings</span>
                  </div>
                </div>
              </div>

              {/* Fast Site */}
              <div className={styles.comp_card_fast}>
                <span className={styles.comp_badge_fast}>My Fast Website Service</span>
                <h3 className={styles.comp_card_title}>Next.js Edge & Clean Architecture</h3>
                <p className={styles.comp_card_desc}>
                  Handcrafted clean semantic code, edge CDN pre-rendering, modern AVIF/WebP images, and instant interactivity.
                </p>
                <div className={styles.comp_list}>
                  <div className={styles.comp_item}>
                    <span className={styles.icon_check}>✓</span>
                    <span><strong>0.4s – 0.8s sub-second instant load times</strong></span>
                  </div>
                  <div className={styles.comp_item}>
                    <span className={styles.icon_check}>✓</span>
                    <span><strong>95–100 Google PageSpeed score guaranteed</strong></span>
                  </div>
                  <div className={styles.comp_item}>
                    <span className={styles.icon_check}>✓</span>
                    <span>Zero layout shifts with fluid mobile experience</span>
                  </div>
                  <div className={styles.comp_item}>
                    <span className={styles.icon_check}>✓</span>
                    <span>Favored by Google algorithms for top SEO rankings</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================
            3. INTERACTIVE CALCULATOR & WHATSAPP GENERATOR
            ============================================ */}
        <section id="calculator" className={styles.calculator_section}>
          <div className={styles.container}>
            <div className={styles.section_heading}>
              <span className={styles.section_tag}>Zero Hassle Contact</span>
              <h2 className={styles.section_title}>Get a Fast WhatsApp or Email Quote</h2>
              <p className={styles.section_subtitle}>
                Customize your requirements and send a ready-made project brief in just 1 tap.
              </p>
            </div>

            <FastQuoteCalculator />
          </div>
        </section>

        {/* ============================================
            4. CORE SPEED ADVANTAGES
            ============================================ */}
        <section className={styles.features_section}>
          <div className={styles.container}>
            <div className={styles.section_heading}>
              <span className={styles.section_tag}>Engineered for Performance</span>
              <h2 className={styles.section_title}>How I Make Your Website Blazing Fast</h2>
              <p className={styles.section_subtitle}>
                Every line of code is optimized to pass Google Core Web Vitals with flying colors.
              </p>
            </div>

            <div className={styles.features_grid}>
              <div className={styles.feature_card}>
                <div className={styles.feature_icon_box}><BoltIcon /></div>
                <h3 className={styles.feature_title}>Sub-Second Edge Delivery</h3>
                <p className={styles.feature_text}>
                  Static site generation and global edge network deployment ensures your website loads instantly anywhere in the world.
                </p>
              </div>

              <div className={styles.feature_card}>
                <div className={styles.feature_icon_box}><RocketIcon /></div>
                <h3 className={styles.feature_title}>Next-Gen Image Optimization</h3>
                <p className={styles.feature_text}>
                  Automatic conversion to WebP and AVIF formats with responsive sizing, lazy loading, and explicit aspect ratios.
                </p>
              </div>

              <div className={styles.feature_card}>
                <div className={styles.feature_icon_box}><SearchIcon /></div>
                <h3 className={styles.feature_title}>Google SEO & Schema Built-in</h3>
                <p className={styles.feature_text}>
                  Structured JSON-LD schemas, OpenGraph social cards, canonical tags, and semantic HTML that search engine bots love.
                </p>
              </div>

              <div className={styles.feature_card}>
                <div className={styles.feature_icon_box}><SmartphoneIcon /></div>
                <h3 className={styles.feature_title}>Mobile-First Touch Optimization</h3>
                <p className={styles.feature_text}>
                  Over 70% of web traffic is on smartphones. Your website will be buttery smooth on iPhones, Androids, and tablets.
                </p>
              </div>

              <div className={styles.feature_card}>
                <div className={styles.feature_icon_box}><ShieldCheckIcon /></div>
                <h3 className={styles.feature_title}>Clean Code & Zero Bloat</h3>
                <p className={styles.feature_text}>
                  No bulky plugins or unnecessary scripts. Only clean, tree-shaken React and Next.js code tailored to your exact needs.
                </p>
              </div>

              <div className={styles.feature_card}>
                <div className={styles.feature_icon_box}><BarChartIcon /></div>
                <h3 className={styles.feature_title}>High Conversion Funnels</h3>
                <p className={styles.feature_text}>
                  Strategically placed WhatsApp triggers, instant contact forms, and compelling CTAs designed to turn visits into revenue.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================
            5. HOW IT WORKS / SIMPLE PROCESS
            ============================================ */}
        <section className={styles.process_section}>
          <div className={styles.container}>
            <div className={styles.section_heading}>
              <span className={styles.section_tag}>Simple & Transparent</span>
              <h2 className={styles.section_title}>Simple 4-Step Process</h2>
              <p className={styles.section_subtitle}>
                From quick WhatsApp chat to a lightning-fast live website in days.
              </p>
            </div>

            <div className={styles.process_flow}>
              <div className={styles.process_card}>
                <div className={styles.process_number}>1</div>
                <h3 className={styles.process_title}>Message on WhatsApp</h3>
                <p className={styles.process_desc}>
                  Send your business type, reference websites, or requirements in a quick chat.
                </p>
              </div>

              <div className={styles.process_card}>
                <div className={styles.process_number}>2</div>
                <h3 className={styles.process_title}>Free Homepage Mockup</h3>
                <p className={styles.process_desc}>
                  I design a custom, high-speed homepage concept for your business 100% free with zero obligation.
                </p>
              </div>

              <div className={styles.process_card}>
                <div className={styles.process_number}>3</div>
                <h3 className={styles.process_title}>Fast Development</h3>
                <p className={styles.process_desc}>
                  Once you approve the mockup, I build the full high-performance website with unlimited revisions.
                </p>
              </div>

              <div className={styles.process_card}>
                <div className={styles.process_number}>4</div>
                <h3 className={styles.process_title}>Launch & 99/100 Score</h3>
                <p className={styles.process_desc}>
                  We deploy your site, test Core Web Vitals, and hand over complete control with ongoing support.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================
            6. TESTIMONIALS & TRUST PROOFS
            ============================================ */}
        <section className={styles.testimonials_section}>
          <div className={styles.container}>
            <div className={styles.section_heading}>
              <span className={styles.section_tag}>Client Reviews</span>
              <h2 className={styles.section_title}>What Clients Say About Speed & Results</h2>
              <p className={styles.section_subtitle}>
                Trusted by business owners and agency leads worldwide.
              </p>
            </div>

            <div className={styles.test_grid}>
              <div className={styles.test_card}>
                <div className={styles.test_stars}>★★★★★</div>
                <p className={styles.test_quote}>
                  &ldquo;Our previous WordPress site was taking 6 seconds to load on mobile. After the rebuild, the new site loads under 0.7s and our Google PageSpeed score jumped from 32 to 99! WhatsApp inquiries tripled in the first month.&rdquo;
                </p>
                <div className={styles.test_author_info}>
                  <div className={styles.test_avatar}>M</div>
                  <div>
                    <div className={styles.test_name}>Michael R.</div>
                    <div className={styles.test_meta}>🇺🇸 Austin, TX — Real Estate Agency</div>
                  </div>
                </div>
              </div>

              <div className={styles.test_card}>
                <div className={styles.test_stars}>★★★★★</div>
                <p className={styles.test_quote}>
                  &ldquo;The free mockup on WhatsApp was the easiest pitch I have ever experienced. He showed me the design within 48 hours and the speed was unreal. Highly recommended for any serious business.&rdquo;
                </p>
                <div className={styles.test_author_info}>
                  <div className={styles.test_avatar}>E</div>
                  <div>
                    <div className={styles.test_name}>Emma W.</div>
                    <div className={styles.test_meta}>🇬🇧 London, UK — Health & Wellness Brand</div>
                  </div>
                </div>
              </div>

              <div className={styles.test_card}>
                <div className={styles.test_stars}>★★★★★</div>
                <p className={styles.test_quote}>
                  &ldquo;Direct communication over WhatsApp made the whole process painless. Quick turnaround, pristine code, and lightning-fast loading speeds on every single page.&rdquo;
                </p>
                <div className={styles.test_author_info}>
                  <div className={styles.test_avatar}>A</div>
                  <div>
                    <div className={styles.test_name}>Alexandre P.</div>
                    <div className={styles.test_meta}>🇦🇺 Sydney, AU — SaaS Founder</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================
            7. FAQ ACCORDION SECTION
            ============================================ */}
        <section className={styles.faq_section}>
          <div className={styles.container}>
            <div className={styles.section_heading}>
              <span className={styles.section_tag}>Got Questions?</span>
              <h2 className={styles.section_title}>Frequently Asked Questions</h2>
              <p className={styles.section_subtitle}>
                Everything you need to know about fast loading website design and SEO speed optimization.
              </p>
            </div>

            <SpeedFaqAccordion faqs={faqData} />
          </div>
        </section>

        {/* ============================================
            8. FINAL CALL TO ACTION BANNER
            ============================================ */}
        <section className={styles.final_cta_section}>
          <div className={styles.container}>
            <div className={styles.final_cta_card}>
              <div className={styles.final_cta_glow} aria-hidden="true" />
              <h2 className={styles.final_cta_title}>Ready for a Lightning-Fast Website?</h2>
              <p className={styles.final_cta_desc}>
                Stop losing visitors to slow loading speeds. Message me on WhatsApp or send an email right now to claim your <strong>100% Free Custom Homepage Mockup</strong>.
              </p>

              <div className={styles.final_cta_actions}>
                <a
                  href={`https://wa.me/923479429415?text=${quickWhatsAppMsg}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.final_btn_whatsapp}
                  aria-label="Claim Free Homepage Mockup on WhatsApp"
                >
                  <WhatsAppIcon size={24} />
                  <span>Claim Free Design on WhatsApp</span>
                </a>

                <a
                  href="mailto:haftab285@gmail.com?subject=Fast%20Loading%20Website%20Inquiry"
                  className={styles.final_btn_email}
                  aria-label="Send Email Inquiry"
                >
                  <MailIcon size={20} />
                  <span>Email: haftab285@gmail.com</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Floating WhatsApp Quick Action Button */}
        <FloatingWhatsApp />
      </main>

      <Footer hideCtaBlock={true} />
    </>
  );
}
