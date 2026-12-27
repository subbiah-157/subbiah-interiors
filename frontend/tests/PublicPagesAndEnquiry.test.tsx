import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { HeroSection } from '@/features/home/HeroSection';
import { EnquiryForm } from '@/features/enquiries/EnquiryForm';

describe('HeroSection and EnquiryForm', () => {
  it('renders cinematic hero heading and CTAs', () => {
    render(
      <MemoryRouter>
        <HeroSection />
      </MemoryRouter>,
    );
    expect(screen.getByText(/Spaces Designed/i)).toBeInTheDocument();
    expect(screen.getByText(/Around Your/i)).toBeInTheDocument();
    expect(screen.getByText('Lifestyle.')).toBeInTheDocument();
    expect(screen.getByText('Explore Our Projects')).toBeInTheDocument();
    expect(screen.getByText('Get a Quote')).toBeInTheDocument();
  });

  it('validates required enquiry fields via Zod before submission', async () => {
    const user = userEvent.setup();
    render(<EnquiryForm />);
    await user.click(screen.getByRole('button', { name: /submit enquiry/i }));
    expect(await screen.findByText('Please enter your full name')).toBeInTheDocument();
    expect(screen.getByText('Please enter a valid email address')).toBeInTheDocument();
  });
});
