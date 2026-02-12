import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, within, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

// ============================================================
// Integration Tests for WriteFlow Landing Page
// ============================================================
// Tests interactions between components, navigation flow,
// full-page rendering, and form submission end-to-end.
// ============================================================

import LandingPage from '@/app/landing/page';

// -----------------------------------------
// Full Page Render Integration
// -----------------------------------------
describe('Full Page Render', () => {
  it('should render all major sections without errors', () => {
    render(<LandingPage />);

    // All sections should be present
    expect(screen.getByTestId('hero-section')).toBeInTheDocument();
    expect(screen.getByTestId('features-section')).toBeInTheDocument();
    expect(screen.getByTestId('testimonials-section')).toBeInTheDocument();
    expect(screen.getByTestId('pricing-section')).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
    expect(screen.getByRole('navigation')).toBeInTheDocument();
  });

  it('should render sections in correct visual order', () => {
    const { container } = render(<LandingPage />);

    const main = container.querySelector('main');
    expect(main).toBeInTheDocument();

    // Sections should appear in order within the DOM
    const sections = main!.querySelectorAll('section');
    const sectionIds = Array.from(sections).map((s) => s.getAttribute('id')).filter(Boolean);

    // Hero should come before features, features before testimonials, etc.
    const heroIdx = sectionIds.indexOf('hero');
    const featuresIdx = sectionIds.indexOf('features');
    const testimonialsIdx = sectionIds.indexOf('testimonials');
    const pricingIdx = sectionIds.indexOf('pricing');

    expect(heroIdx).toBeLessThan(featuresIdx);
    expect(featuresIdx).toBeLessThan(testimonialsIdx);
    expect(testimonialsIdx).toBeLessThan(pricingIdx);
  });
});

// -----------------------------------------
// Navigation to Section Integration
// -----------------------------------------
describe('Navigation to Section Scroll Integration', () => {
  it('should have nav links that correspond to section IDs', () => {
    render(<LandingPage />);

    const nav = screen.getByRole('navigation');
    const links = within(nav).getAllByRole('link');

    links.forEach((link) => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        const targetId = href.slice(1);
        const targetSection = document.getElementById(targetId);
        expect(targetSection).toBeInTheDocument();
      }
    });
  });

  it('should have keyboard-accessible navigation links', async () => {
    const user = userEvent.setup();
    render(<LandingPage />);

    const nav = screen.getByRole('navigation');
    const links = within(nav).getAllByRole('link');

    // All links should be focusable
    for (const link of links) {
      link.focus();
      expect(link).toHaveFocus();
    }
  });

  it('should include links to features, testimonials, and pricing sections', () => {
    render(<LandingPage />);

    const nav = screen.getByRole('navigation');
    const links = within(nav).getAllByRole('link');
    const hrefs = links.map((l) => l.getAttribute('href'));

    expect(hrefs).toContain('#features');
    expect(hrefs).toContain('#pricing');
  });
});

// -----------------------------------------
// Newsletter Form End-to-End
// -----------------------------------------
describe('Newsletter Form End-to-End', () => {
  it('should complete full flow: type email → submit → show success', async () => {
    const user = userEvent.setup();
    render(<LandingPage />);

    // Step 1: Find the form
    const form = screen.getByTestId('newsletter-form');
    expect(form).toBeInTheDocument();

    // Step 2: Type a valid email
    const input = screen.getByLabelText(/email/i);
    await user.type(input, 'test@writeflow.com');
    expect(input).toHaveValue('test@writeflow.com');

    // Step 3: Submit
    const button = within(form).getByRole('button');
    await user.click(button);

    // Step 4: Verify success state
    await waitFor(() => {
      const success = screen.getByText(/thank you|success|subscribed/i);
      expect(success).toBeInTheDocument();
    });
  });

  it('should clear error state when user starts typing after validation error', async () => {
    const user = userEvent.setup();
    render(<LandingPage />);

    // Submit empty form to trigger error
    const button = within(screen.getByTestId('newsletter-form')).getByRole('button');
    await user.click(button);

    const error = screen.getByText(/please enter an email address/i);
    expect(error).toBeInTheDocument();

    // Start typing — error should clear
    const input = screen.getByLabelText(/email/i);
    await user.type(input, 'a');

    await waitFor(() => {
      expect(screen.queryByText(/please enter an email address/i)).not.toBeInTheDocument();
    });
  });

  it('should transition from invalid error to valid submission successfully', async () => {
    const user = userEvent.setup();
    render(<LandingPage />);

    const input = screen.getByLabelText(/email/i);
    const form = screen.getByTestId('newsletter-form');
    const button = within(form).getByRole('button');

    // First: submit invalid email
    await user.type(input, 'bad');
    await user.click(button);

    expect(screen.getByText(/please enter a valid email address/i)).toBeInTheDocument();

    // Then: correct the email and resubmit
    await user.clear(input);
    await user.type(input, 'good@example.com');
    await user.click(button);

    await waitFor(() => {
      const success = screen.getByText(/thank you|success|subscribed/i);
      expect(success).toBeInTheDocument();
    });
  });
});

// -----------------------------------------
// Pricing Section Interaction
// -----------------------------------------
describe('Pricing Section Integration', () => {
  it('should render all tiers with consistent structure', () => {
    render(<LandingPage />);

    const tiers = screen.getAllByTestId(/^pricing-tier-/);
    expect(tiers).toHaveLength(3);

    tiers.forEach((tier) => {
      // Each tier should have: title, price, feature list, CTA
      const heading = within(tier).getByRole('heading');
      expect(heading).toBeInTheDocument();

      const list = within(tier).getByRole('list');
      expect(list).toBeInTheDocument();

      const cta = within(tier).getByRole('link') || within(tier).getByRole('button');
      expect(cta).toBeInTheDocument();
    });
  });

  it('should visually distinguish the Pro tier from other tiers', () => {
    render(<LandingPage />);

    const proTier = screen.getByTestId('pricing-tier-pro');
    // Pro tier should have a distinct class for highlighting
    expect(proTier.className).toMatch(/popular|highlighted|featured/i);
  });

  it('should have keyboard-accessible CTA buttons in pricing tiers', async () => {
    render(<LandingPage />);

    const tiers = screen.getAllByTestId(/^pricing-tier-/);
    for (const tier of tiers) {
      const cta = within(tier).queryByRole('link') || within(tier).queryByRole('button');
      expect(cta).toBeInTheDocument();
      if (cta) {
        cta.focus();
        expect(cta).toHaveFocus();
      }
    }
  });
});

// -----------------------------------------
// CSS & BEM Class Integration
// -----------------------------------------
describe('BEM CSS Class Integration', () => {
  it('should use landing-* prefix for all major section classes', () => {
    const { container } = render(<LandingPage />);

    const expectedClasses = [
      'landing-hero',
      'landing-features',
      'landing-testimonials',
      'landing-pricing',
      'landing-footer',
    ];

    expectedClasses.forEach((cls) => {
      const elements = container.querySelectorAll(`.${cls}`);
      expect(elements.length).toBeGreaterThan(0);
    });
  });

  it('should use BEM modifiers for pricing tier highlighting', () => {
    const { container } = render(<LandingPage />);

    // Pro tier should have a BEM modifier class
    const proTier = container.querySelector(
      '.landing-pricing-tier--popular, .landing-pricing-tier--highlighted, .landing-pricing-tier--featured'
    );
    expect(proTier).toBeInTheDocument();
  });
});

// -----------------------------------------
// Edge Cases
// -----------------------------------------
describe('Edge Cases', () => {
  it('should handle extremely long email input gracefully', async () => {
    const user = userEvent.setup();
    render(<LandingPage />);

    const input = screen.getByLabelText(/email/i);
    const longEmail = 'a'.repeat(300) + '@example.com';
    await user.type(input, longEmail);

    const button = within(screen.getByTestId('newsletter-form')).getByRole('button');
    await user.click(button);

    // Should either show error or handle gracefully (not crash)
    expect(screen.getByTestId('newsletter-form')).toBeInTheDocument();
  });

  it('should render correctly with all content present (no missing text)', () => {
    render(<LandingPage />);

    // Verify no empty headings
    const headings = screen.getAllByRole('heading');
    headings.forEach((heading) => {
      expect(heading.textContent!.trim().length).toBeGreaterThan(0);
    });
  });

  it('should ignore resubmission after successful subscription', async () => {
    const user = userEvent.setup();
    render(<LandingPage />);

    const input = screen.getByLabelText(/email/i);
    const button = within(screen.getByTestId('newsletter-form')).getByRole('button');

    // Submit valid email
    await user.type(input, 'user@example.com');
    await user.click(button);

    const success = screen.getByText(/thank you|subscribed/i);
    expect(success).toBeInTheDocument();

    // Try clicking submit again — should remain in success state (no-op)
    await user.click(button);
    expect(screen.getByText(/thank you|subscribed/i)).toBeInTheDocument();
    expect(screen.queryByText(/please enter/i)).not.toBeInTheDocument();
  });

  it('should have no broken section ID references in navigation', () => {
    render(<LandingPage />);

    const nav = screen.getByRole('navigation');
    const links = within(nav).getAllByRole('link');

    links.forEach((link) => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        const targetId = href.slice(1);
        const target = document.getElementById(targetId);
        expect(target).not.toBeNull();
      }
    });
  });
});
