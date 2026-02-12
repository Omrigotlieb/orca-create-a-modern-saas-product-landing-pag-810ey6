'use client';

import { useState, FormEvent, ChangeEvent } from 'react';
import { validateEmail } from '@/lib/validation';

// ============================================================
// Constants
// ============================================================

const FEATURES = [
  {
    id: 'ai-suggestions',
    icon: '✦',
    title: 'AI Suggestions',
    description: 'Real-time writing suggestions powered by advanced AI to improve clarity and impact.',
  },
  {
    id: 'tone-control',
    icon: '◎',
    title: 'Tone Control',
    description: 'Adjust writing tone — professional, casual, persuasive, and more — with a single click.',
  },
  {
    id: 'team-collaboration',
    icon: '⬡',
    title: 'Team Collaboration',
    description: 'Share and edit documents together in real-time with built-in commenting and versioning.',
  },
] as const;

const TESTIMONIALS = [
  {
    id: '1',
    name: 'Sarah Chen',
    role: 'Content Strategist at TechCorp',
    quote: 'This tool transformed how our team creates content. The AI suggestions alone saved us hours every week.',
  },
  {
    id: '2',
    name: 'Marcus Johnson',
    role: 'Freelance Journalist',
    quote: 'The tone control feature is a game-changer. I switch between formal articles and casual blogs effortlessly.',
  },
  {
    id: '3',
    name: 'Priya Patel',
    role: 'Marketing Director at StartupXYZ',
    quote: 'Our entire marketing team collaborates here now. The real-time editing is incredibly smooth.',
  },
] as const;

const PRICING_TIERS = [
  {
    id: 'free',
    name: 'Free',
    price: '$0',
    period: '',
    cta: 'Get Started',
    features: [
      '5 documents per month',
      'Basic AI suggestions',
      'Standard tone presets',
      'Email support',
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    price: '$19',
    period: '/mo',
    cta: 'Start Free Trial',
    popular: true,
    features: [
      'Unlimited documents',
      'Advanced AI suggestions',
      'Custom tone profiles',
      'Priority support',
      'Export to PDF & Word',
      'Version history',
    ],
  },
  {
    id: 'team',
    name: 'Team',
    price: '$49',
    period: '/mo',
    cta: 'Contact Sales',
    features: [
      'Everything in Pro',
      'Unlimited team members',
      'Admin dashboard',
      'SSO & security controls',
      'Dedicated account manager',
      'Custom integrations',
    ],
  },
] as const;

const NAV_LINKS = [
  { href: '#features', label: 'Features' },
  { href: '#testimonials', label: 'Testimonials' },
  { href: '#pricing', label: 'Pricing' },
] as const;

const FOOTER_LINKS = [
  { href: '#privacy', label: 'Privacy Policy' },
  { href: '#terms', label: 'Terms of Service' },
  { href: '#contact', label: 'Contact' },
] as const;

/** Newsletter form status states */
type FormStatus = 'idle' | 'error' | 'success';

/** Maximum allowed email length */
const MAX_EMAIL_LENGTH = 254;

// ============================================================
// Component
// ============================================================

/**
 * WriteFlow landing page component.
 * Renders a complete SaaS product landing page with hero, features,
 * testimonials, pricing, and footer sections.
 */
export default function LandingPage() {
  const [email, setEmail] = useState('');
  const [formStatus, setFormStatus] = useState<FormStatus>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const currentYear = new Date().getFullYear();

  /** Handles newsletter form submission with validation */
  function handleNewsletterSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (isSubmitted) return;

    if (!email.trim()) {
      setFormStatus('error');
      setErrorMessage('Please enter an email address');
      return;
    }

    if (email.length > MAX_EMAIL_LENGTH || !validateEmail(email)) {
      setFormStatus('error');
      setErrorMessage('Please enter a valid email address');
      return;
    }

    setFormStatus('success');
    setIsSubmitted(true);
    setErrorMessage('');
  }

  /** Clears error state when user types */
  function handleEmailChange(e: ChangeEvent<HTMLInputElement>) {
    setEmail(e.target.value);
    if (formStatus === 'error') {
      setFormStatus('idle');
      setErrorMessage('');
    }
  }

  return (
    <>
      {/* Navigation */}
      <header className="landing-header">
        <nav className="landing-nav" aria-label="Main navigation">
          <span className="landing-nav__brand">WriteFlow</span>
          <ul className="landing-nav__links">
            {NAV_LINKS.map((link) => (
              <li key={link.href} className="landing-nav__item">
                <a href={link.href} className="landing-nav__link">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main className="landing-main">
        {/* Hero Section */}
        <section
          id="hero"
          className="landing-hero"
          data-testid="hero-section"
        >
          <div className="landing-hero__content">
            <h1 className="landing-hero__headline">
              Write Better, Faster, Smarter
            </h1>
            <p className="landing-hero__subtitle">
              The AI-powered writing assistant that helps you create compelling
              content in a fraction of the time.
            </p>
            <a href="#pricing" className="landing-hero__cta">
              Start Writing Free
            </a>
          </div>
          <div
            className="landing-hero__illustration"
            data-testid="hero-illustration"
            aria-hidden="true"
          />
        </section>

        {/* Features Section */}
        <section
          id="features"
          className="landing-features"
          data-testid="features-section"
        >
          <h2 className="landing-features__heading">Features</h2>
          <div className="landing-features__grid">
            {FEATURES.map((feature, index) => (
              <div
                key={feature.id}
                className="landing-features__card"
                data-testid={`feature-card-${index}`}
              >
                <span
                  className="landing-features__icon"
                  data-testid={`feature-icon-${index}`}
                  aria-hidden="true"
                >
                  {feature.icon}
                </span>
                <h3 className="landing-features__title">{feature.title}</h3>
                <p className="landing-features__description">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Testimonials Section */}
        <section
          id="testimonials"
          className="landing-testimonials"
          data-testid="testimonials-section"
        >
          <h2 className="landing-testimonials__heading">
            Trusted by 10,000+ writers
          </h2>
          <div className="landing-testimonials__grid">
            {TESTIMONIALS.map((testimonial, index) => (
              <div
                key={testimonial.id}
                className="landing-testimonials__card"
                data-testid={`testimonial-card-${index}`}
              >
                <div
                  className="landing-testimonials__avatar"
                  data-testid={`testimonial-avatar-${index}`}
                  aria-hidden="true"
                >
                  {testimonial.name.charAt(0)}
                </div>
                <blockquote className="landing-testimonials__quote">
                  <p>&ldquo;{testimonial.quote}&rdquo;</p>
                </blockquote>
                <div
                  className="landing-testimonials__author"
                  data-testid={`testimonial-author-${index}`}
                >
                  <cite className="landing-testimonials__name">
                    {testimonial.name}
                  </cite>
                  <span className="landing-testimonials__role">
                    {testimonial.role}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Pricing Section */}
        <section
          id="pricing"
          className="landing-pricing"
          data-testid="pricing-section"
        >
          <h2 className="landing-pricing__heading">
            Simple, Transparent Pricing
          </h2>
          <div className="landing-pricing__grid">
            {PRICING_TIERS.map((tier) => (
              <div
                key={tier.id}
                className={`landing-pricing__tier${
                  'popular' in tier && tier.popular
                    ? ' landing-pricing-tier--popular'
                    : ''
                }`}
                data-testid={`pricing-tier-${tier.id}`}
              >
                {'popular' in tier && tier.popular && (
                  <span className="landing-pricing__badge">Most Popular</span>
                )}
                <h3 className="landing-pricing__tier-name">{tier.name}</h3>
                <div className="landing-pricing__price">
                  <span className="landing-pricing__amount">{tier.price}</span>
                  {tier.period && (
                    <span className="landing-pricing__period">
                      {tier.period}
                    </span>
                  )}
                </div>
                <ul className="landing-pricing__features">
                  {tier.features.map((feature) => (
                    <li key={feature} className="landing-pricing__feature">
                      {feature}
                    </li>
                  ))}
                </ul>
                <a
                  href="#"
                  className="landing-pricing__cta"
                >
                  {tier.cta}
                </a>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="landing-footer">
        <div className="landing-footer__content">
          <div className="landing-footer__links">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="landing-footer__link"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Newsletter */}
          <form
            className="landing-footer__newsletter"
            data-testid="newsletter-form"
            onSubmit={handleNewsletterSubmit}
            noValidate
          >
            <label
              htmlFor="newsletter-email"
              className="landing-footer__label"
            >
              Email address
            </label>
            <div className="landing-footer__input-group">
              <input
                id="newsletter-email"
                type="email"
                className="landing-footer__input"
                placeholder="you@example.com"
                value={email}
                onChange={handleEmailChange}
                disabled={isSubmitted}
                aria-describedby={
                  errorMessage ? 'newsletter-feedback' : undefined
                }
              />
              <button
                type="submit"
                className="landing-footer__submit"
                disabled={isSubmitted}
              >
                Subscribe
              </button>
            </div>
            {formStatus === 'error' && errorMessage && (
              <p
                id="newsletter-feedback"
                className="landing-footer__error"
                role="alert"
              >
                {errorMessage}
              </p>
            )}
            {formStatus === 'success' && (
              <p
                id="newsletter-feedback"
                className="landing-footer__success"
                role="status"
              >
                Thank you for subscribing!
              </p>
            )}
          </form>

          <p className="landing-footer__copyright">
            &copy; {currentYear} All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
}
