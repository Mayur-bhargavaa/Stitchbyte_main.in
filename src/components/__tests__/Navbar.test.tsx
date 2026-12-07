import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Navbar from '../Navbar';

vi.mock('next/navigation', () => ({
  usePathname: vi.fn(() => '/'),
}));

vi.mock('next/image', () => ({
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  default: (props: any) => {
    // eslint-disable-next-line @next/next/no-img-element
    return <img {...props} src={props.src} alt={props.alt} />;
  },
}));

describe('Navbar Component', () => {
  it('renders the new menu on desktop', () => {
    render(<Navbar />);

    expect(screen.getByRole('button', { name: /Services/ })).toBeInTheDocument();
    for (const label of ['Ready-made Software', 'Work', 'Pricing', 'About', 'Blog']) {
      expect(screen.getByRole('link', { name: label })).toHaveAttribute('href');
    }
    expect(screen.queryByText('Get a Quote')).not.toBeInTheDocument();
    expect(screen.queryByText('Prebuilt')).not.toBeInTheDocument();
  });

  it('has a single strategy-call button and no other CTA', () => {
    render(<Navbar />);
    // Desktop CTA only; the mobile one is inside the closed menu.
    expect(screen.getAllByText('Book a Free Strategy Call')).toHaveLength(1);
  });

  it('shows the four services in the Services dropdown', () => {
    render(<Navbar />);
    fireEvent.click(screen.getAllByRole('button', { name: /Services/ })[0]);
    for (const label of ['Websites', 'Meta Ads and Social Media', 'Automation', 'Graphic Design and UI/UX']) {
      expect(screen.getByRole('link', { name: new RegExp(label) })).toBeInTheDocument();
    }
  });

  it('has a WhatsApp link and no phone button', () => {
    render(<Navbar />);
    expect(screen.getByRole('link', { name: 'Chat on WhatsApp' })).toHaveAttribute('href', expect.stringContaining('wa.me/919461330819'));
    expect(screen.queryByRole('link', { name: 'Call StitchByte' })).not.toBeInTheDocument();
  });

  it('toggles the mobile menu and its CTA', () => {
    render(<Navbar />);
    const toggle = screen.getByRole('button', { name: 'Toggle menu' });
    expect(screen.getAllByRole('link', { name: 'Pricing' }).length).toBe(1);
    fireEvent.click(toggle);
    expect(screen.getAllByRole('link', { name: 'Pricing' }).length).toBe(2);
    expect(screen.getAllByText('Book a Free Strategy Call')).toHaveLength(2);
    fireEvent.click(toggle);
    expect(screen.getAllByRole('link', { name: 'Pricing' }).length).toBe(1);
  });
});
