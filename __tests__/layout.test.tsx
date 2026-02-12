import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import RootLayout, { metadata } from '@/app/layout';

describe('RootLayout', () => {
  it('should render children within an html and body element', () => {
    const { container } = render(
      <RootLayout>
        <div data-testid="child">Hello</div>
      </RootLayout>
    );

    expect(screen.getByTestId('child')).toBeInTheDocument();
    expect(screen.getByTestId('child')).toHaveTextContent('Hello');
  });

  it('should set lang="en" on the html element', () => {
    const { container } = render(
      <RootLayout>
        <p>Content</p>
      </RootLayout>
    );

    const html = container.querySelector('html');
    expect(html).toHaveAttribute('lang', 'en');
  });

  it('should wrap children in a body element', () => {
    const { container } = render(
      <RootLayout>
        <span>Test</span>
      </RootLayout>
    );

    const body = container.querySelector('body');
    expect(body).toBeInTheDocument();
  });
});

describe('Layout metadata', () => {
  it('should export metadata with title and description', () => {
    expect(metadata.title).toBe('WriteFlow — AI-Powered Writing Assistant');
    expect(metadata.description).toContain('WriteFlow');
  });
});
