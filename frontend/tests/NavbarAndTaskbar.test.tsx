import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { MobileTaskbar } from '@/components/layout/MobileTaskbar';
import { Navbar } from '@/components/layout/Navbar';

describe('Navbar and MobileTaskbar', () => {
  it('renders transparent navbar on homepage hero and solid navbar on other pages', () => {
    const { unmount } = render(
      <MemoryRouter>
        <Navbar transparentOverHero />
      </MemoryRouter>,
    );
    expect(screen.getByTestId('desktop-navbar')).toHaveAttribute('data-state', 'transparent');
    unmount();

    render(
      <MemoryRouter>
        <Navbar transparentOverHero={false} />
      </MemoryRouter>,
    );
    expect(screen.getByTestId('desktop-navbar')).toHaveAttribute('data-state', 'solid');
  });

  it('renders mobile taskbar hidden on desktop with core routes', () => {
    render(
      <MemoryRouter>
        <MobileTaskbar />
      </MemoryRouter>,
    );
    const taskbar = screen.getByTestId('mobile-taskbar');
    expect(taskbar.className).toContain('md:hidden');
    expect(screen.getByText('Home')).toBeInTheDocument();
    expect(screen.getByText('Services')).toBeInTheDocument();
    expect(screen.getByText('Projects')).toBeInTheDocument();
    expect(screen.getByText('Contact')).toBeInTheDocument();
  });
});
