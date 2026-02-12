import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

// ============================================================
// Unit Tests for WriteFlow Landing Page
// ============================================================
// These tests cover all 7 user stories from stories.md:
//   1. Hero Section & CTA
//   2. Features Section
//   3. Social Proof & Testimonials
//   4. Pricing Section
//   5. Navigation & Smooth Scrolling
//   6. Footer & Newsletter Signup
//   7. Responsive Layout & BEM CSS
// ============================================================

// We import the page component — this will fail until implemented
import LandingPage from '@/app/landing/page';

// ---------------------
// Story 1: Hero Section
// ---------------------
describe('Hero Section', () => {
  beforeEach(() => {
    render(<LandingPage />);
  });

  it('should render the headline "Write Better, Faster, Smarter"', () => {
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toHaveTextContent('Write Better, Faster, Smarter');
  });

  it('should render a subtitle describing the AI-powered writing assistant', () => {
    const subtitle = screen.getByText(/ai-powered/i);
    expect(subtitle).toBeInTheDocument();
  });

  it('should render a CTA button with text "Start Writing Free"', () => {
    const ctaButton = screen.getByRole('link', { name: /start writing free/i });
    expect(ctaButton).toBeInTheDocument();
  });

  it('should render a hero illustration placeholder with gradient', () => {
    const hero = screen.getByTestId('hero-illustration');
    expect(hero).toBeInTheDocument();
    expect(hero).toHaveAttribute('aria-hidden', 'true');
  });

  it('should use semantic <header> or <section> element for the hero', () => {
    const heroSection = screen.getByTestId('hero-section');
    expect(heroSection.tagName).toBe('SECTION');
  });

  it('should have the hero section with landing-hero BEM class', () => {
    const heroSection = screen.getByTestId('hero-section');
    expect(heroSection.className).toMatch(/landing-hero/);
  });
});

// -------------------------
// Story 2: Features Section
// -------------------------
describe('Features Section', () => {
  beforeEach(() => {
    render(<LandingPage />);
  });

  it('should render a section with heading "Features" or similar', () => {
    const section = screen.getByTestId('features-section');
    expect(section).toBeInTheDocument();
    const heading = within(section).getByRole('heading', { level: 2 });
    expect(heading).toBeInTheDocument();
  });

  it('should render exactly 3 feature cards', () => {
    const cards = screen.getAllByTestId(/^feature-card-/);
    expect(cards).toHaveLength(3);
  });

  it('should render "AI Suggestions" feature with description', () => {
    const card = screen.getByText('AI Suggestions');
    expect(card).toBeInTheDocument();
    const description = screen.getByText(/real-time writing suggestions/i);
    expect(description).toBeInTheDocument();
  });

  it('should render "Tone Control" feature with description', () => {
    const card = screen.getByText('Tone Control');
    expect(card).toBeInTheDocument();
    const description = screen.getByText(/adjust writing tone/i);
    expect(description).toBeInTheDocument();
  });

  it('should render "Team Collaboration" feature with description', () => {
    const card = screen.getByText('Team Collaboration');
    expect(card).toBeInTheDocument();
    const description = screen.getByText(/share and edit documents/i);
    expect(description).toBeInTheDocument();
  });

  it('should render icons with aria-hidden="true" for decorative elements', () => {
    const icons = screen.getAllByTestId(/^feature-icon-/);
    expect(icons.length).toBe(3);
    icons.forEach((icon) => {
      expect(icon).toHaveAttribute('aria-hidden', 'true');
    });
  });

  it('should use landing-features BEM class on the section', () => {
    const section = screen.getByTestId('features-section');
    expect(section.className).toMatch(/landing-features/);
  });
});

// -----------------------------------
// Story 3: Social Proof & Testimonials
// -----------------------------------
describe('Social Proof & Testimonials Section', () => {
  beforeEach(() => {
    render(<LandingPage />);
  });

  it('should render "Trusted by 10,000+ writers" heading', () => {
    const heading = screen.getByText(/trusted by 10,000\+ writers/i);
    expect(heading).toBeInTheDocument();
  });

  it('should render exactly 3 testimonial cards', () => {
    const cards = screen.getAllByTestId(/^testimonial-card-/);
    expect(cards).toHaveLength(3);
  });

  it('should render each testimonial with name, role, and quote', () => {
    const cards = screen.getAllByTestId(/^testimonial-card-/);
    cards.forEach((card) => {
      const quote = within(card).getByRole('blockquote') || within(card).queryByText(/.+/);
      expect(quote).toBeInTheDocument();
      const cite = within(card).getByTestId(/testimonial-author/);
      expect(cite).toBeInTheDocument();
    });
  });

  it('should render avatar placeholders for each testimonial', () => {
    const avatars = screen.getAllByTestId(/^testimonial-avatar-/);
    expect(avatars).toHaveLength(3);
  });

  it('should use semantic <blockquote> elements for quotes', () => {
    const blockquotes = document.querySelectorAll('blockquote');
    expect(blockquotes.length).toBe(3);
  });

  it('should use landing-testimonials BEM class on the section', () => {
    const section = screen.getByTestId('testimonials-section');
    expect(section.className).toMatch(/landing-testimonials/);
  });
});

// -----------------------
// Story 4: Pricing Section
// -----------------------
describe('Pricing Section', () => {
  beforeEach(() => {
    render(<LandingPage />);
  });

  it('should render a pricing section with heading', () => {
    const section = screen.getByTestId('pricing-section');
    expect(section).toBeInTheDocument();
    const heading = within(section).getByRole('heading', { level: 2 });
    expect(heading).toBeInTheDocument();
  });

  it('should render exactly 3 pricing tiers', () => {
    const tiers = screen.getAllByTestId(/^pricing-tier-/);
    expect(tiers).toHaveLength(3);
  });

  it('should render Free tier with $0 price', () => {
    const freeTier = screen.getByTestId('pricing-tier-free');
    expect(freeTier).toBeInTheDocument();
    expect(within(freeTier).getByText(/free/i)).toBeInTheDocument();
  });

  it('should render Pro tier with $19/mo price', () => {
    const proTier = screen.getByTestId('pricing-tier-pro');
    expect(proTier).toBeInTheDocument();
    expect(within(proTier).getByText(/\$19/)).toBeInTheDocument();
  });

  it('should render Team tier with $49/mo price', () => {
    const teamTier = screen.getByTestId('pricing-tier-team');
    expect(teamTier).toBeInTheDocument();
    expect(within(teamTier).getByText(/\$49/)).toBeInTheDocument();
  });

  it('should highlight Pro tier as "Most Popular"', () => {
    const proTier = screen.getByTestId('pricing-tier-pro');
    const badge = within(proTier).getByText(/most popular/i);
    expect(badge).toBeInTheDocument();
  });

  it('should render feature lists for each pricing tier', () => {
    const tiers = screen.getAllByTestId(/^pricing-tier-/);
    tiers.forEach((tier) => {
      const list = within(tier).getByRole('list');
      expect(list).toBeInTheDocument();
      const items = within(tier).getAllByRole('listitem');
      expect(items.length).toBeGreaterThan(0);
    });
  });

  it('should render CTA buttons for each pricing tier', () => {
    const tiers = screen.getAllByTestId(/^pricing-tier-/);
    tiers.forEach((tier) => {
      const button = within(tier).getByRole('link') || within(tier).getByRole('button');
      expect(button).toBeInTheDocument();
    });
  });

  it('should use landing-pricing BEM class on the section', () => {
    const section = screen.getByTestId('pricing-section');
    expect(section.className).toMatch(/landing-pricing/);
  });
});

// -----------------------
// Story 5: Navigation
// -----------------------
describe('Navigation', () => {
  beforeEach(() => {
    render(<LandingPage />);
  });

  it('should render a navigation bar with anchor links', () => {
    const nav = screen.getByRole('navigation');
    expect(nav).toBeInTheDocument();
    const links = within(nav).getAllByRole('link');
    expect(links.length).toBeGreaterThanOrEqual(3);
  });

  it('should have anchor links pointing to section IDs', () => {
    const nav = screen.getByRole('navigation');
    const links = within(nav).getAllByRole('link');
    links.forEach((link) => {
      const href = link.getAttribute('href');
      expect(href).toMatch(/^#/);
    });
  });

  it('should render the WriteFlow brand/logo in the nav', () => {
    const brand = screen.getByText(/writeflow/i);
    expect(brand).toBeInTheDocument();
  });

  it('should have accessible navigation with aria-label', () => {
    const nav = screen.getByRole('navigation');
    expect(nav).toHaveAttribute('aria-label');
  });
});

// --------------------------------
// Story 6: Footer & Newsletter
// --------------------------------
describe('Footer', () => {
  beforeEach(() => {
    render(<LandingPage />);
  });

  it('should render a <footer> element', () => {
    const footer = screen.getByRole('contentinfo');
    expect(footer).toBeInTheDocument();
  });

  it('should render copyright text with current year', () => {
    const year = new Date().getFullYear().toString();
    const copyright = screen.getByText(new RegExp(year));
    expect(copyright).toBeInTheDocument();
    expect(copyright.textContent).toMatch(/©|copyright/i);
  });

  it('should render footer links', () => {
    const footer = screen.getByRole('contentinfo');
    const links = within(footer).getAllByRole('link');
    expect(links.length).toBeGreaterThan(0);
  });

  it('should use landing-footer BEM class on the footer', () => {
    const footer = screen.getByRole('contentinfo');
    expect(footer.className).toMatch(/landing-footer/);
  });
});

describe('Newsletter Signup', () => {
  beforeEach(() => {
    render(<LandingPage />);
  });

  it('should render a newsletter signup form', () => {
    const form = screen.getByTestId('newsletter-form');
    expect(form).toBeInTheDocument();
  });

  it('should render an email input with accessible label', () => {
    const input = screen.getByLabelText(/email/i);
    expect(input).toBeInTheDocument();
    expect(input).toHaveAttribute('type', 'email');
  });

  it('should render a submit button for the newsletter', () => {
    const form = screen.getByTestId('newsletter-form');
    const button = within(form).getByRole('button');
    expect(button).toBeInTheDocument();
  });
});

// --------------------------------
// Email Validation Logic (Unit)
// --------------------------------
describe('Email Validation', () => {
  // We import the validation function — will fail until implemented
  let validateEmail: (email: string) => boolean;

  beforeEach(async () => {
    const mod = await import('@/lib/validation');
    validateEmail = mod.validateEmail;
  });

  it('should return true for a valid email address', () => {
    expect(validateEmail('user@example.com')).toBe(true);
  });

  it('should return true for email with subdomain', () => {
    expect(validateEmail('user@mail.example.com')).toBe(true);
  });

  it('should return false for an empty string', () => {
    expect(validateEmail('')).toBe(false);
  });

  it('should return false for email without @ symbol', () => {
    expect(validateEmail('userexample.com')).toBe(false);
  });

  it('should return false for email without domain', () => {
    expect(validateEmail('user@')).toBe(false);
  });

  it('should return false for email without TLD', () => {
    expect(validateEmail('user@example')).toBe(false);
  });

  it('should return false for email with spaces', () => {
    expect(validateEmail('user @example.com')).toBe(false);
  });

  it('should return false for null-ish values when cast to string', () => {
    expect(validateEmail(undefined as unknown as string)).toBe(false);
    expect(validateEmail(null as unknown as string)).toBe(false);
  });
});

// --------------------------------
// Newsletter Form State Machine
// --------------------------------
describe('Newsletter Form States', () => {
  it('should show error message when submitting empty email', async () => {
    const user = userEvent.setup();
    render(<LandingPage />);

    const button = within(screen.getByTestId('newsletter-form')).getByRole('button');
    await user.click(button);

    const error = screen.getByText(/please enter an email address/i);
    expect(error).toBeInTheDocument();
  });

  it('should show error message when submitting invalid email', async () => {
    const user = userEvent.setup();
    render(<LandingPage />);

    const input = screen.getByLabelText(/email/i);
    await user.type(input, 'notanemail');

    const button = within(screen.getByTestId('newsletter-form')).getByRole('button');
    await user.click(button);

    const error = screen.getByText(/please enter a valid email address/i);
    expect(error).toBeInTheDocument();
  });

  it('should show success state when submitting valid email', async () => {
    const user = userEvent.setup();
    render(<LandingPage />);

    const input = screen.getByLabelText(/email/i);
    await user.type(input, 'user@example.com');

    const button = within(screen.getByTestId('newsletter-form')).getByRole('button');
    await user.click(button);

    const success = screen.getByText(/thank you|success|subscribed/i);
    expect(success).toBeInTheDocument();
  });

  it('should prevent duplicate submissions after success', async () => {
    const user = userEvent.setup();
    render(<LandingPage />);

    const input = screen.getByLabelText(/email/i);
    await user.type(input, 'user@example.com');

    const button = within(screen.getByTestId('newsletter-form')).getByRole('button');
    await user.click(button);

    // After success, button should be disabled or form replaced
    const disabledButton = screen.queryByRole('button', { name: /subscribe|sign up|submit/i });
    if (disabledButton) {
      expect(disabledButton).toBeDisabled();
    } else {
      // Form was replaced with success message
      const success = screen.getByText(/thank you|success|subscribed/i);
      expect(success).toBeInTheDocument();
    }
  });
});

// --------------------------------
// Accessibility Tests
// --------------------------------
describe('Accessibility', () => {
  beforeEach(() => {
    render(<LandingPage />);
  });

  it('should have exactly one h1 element on the page', () => {
    const h1Elements = screen.getAllByRole('heading', { level: 1 });
    expect(h1Elements).toHaveLength(1);
  });

  it('should use semantic landmark elements', () => {
    expect(screen.getByRole('banner') || screen.getByRole('navigation')).toBeInTheDocument();
    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  });

  it('should have logical heading hierarchy (h1 then h2s)', () => {
    const allHeadings = screen.getAllByRole('heading');
    const levels = allHeadings.map((h) => {
      const tag = h.tagName.toLowerCase();
      return parseInt(tag.replace('h', ''), 10);
    });
    // First heading should be h1
    expect(levels[0]).toBe(1);
    // No heading should skip levels (e.g., h1 -> h3 without h2)
    for (let i = 1; i < levels.length; i++) {
      expect(levels[i]).toBeLessThanOrEqual(levels[i - 1] + 1);
    }
  });

  it('should have section IDs for scroll navigation targets', () => {
    const sections = [
      screen.getByTestId('hero-section'),
      screen.getByTestId('features-section'),
      screen.getByTestId('testimonials-section'),
      screen.getByTestId('pricing-section'),
    ];
    sections.forEach((section) => {
      expect(section).toHaveAttribute('id');
    });
  });

  it('should have accessible form inputs with labels', () => {
    const emailInput = screen.getByLabelText(/email/i);
    expect(emailInput).toBeInTheDocument();
  });
});
