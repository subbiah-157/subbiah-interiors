import { expect, test } from '@playwright/test';

test.describe('Subbiah Interiors Public & Responsive Navigation', () => {
  test('homepage hero, transparent-to-solid navbar, and division pages', async ({ page, isMobile }) => {
    await page.goto('/');
    await expect(page.getByText('Spaces Designed Around Your Lifestyle.')).toBeVisible();

    const navbar = page.getByTestId('desktop-navbar');
    await expect(navbar).toHaveAttribute('data-state', 'transparent');

    // Scroll past hero
    await page.evaluate(() => window.scrollTo(0, 1200));
    await expect(navbar).toHaveAttribute('data-state', 'solid');

    // Mobile taskbar visible only on mobile, hidden on desktop
    const taskbar = page.getByTestId('mobile-taskbar');
    if (isMobile) {
      await expect(taskbar).toBeVisible();
    } else {
      await expect(taskbar).toBeHidden();
    }

    // Navigate to Interior Services (solid navbar from start)
    await page.goto('/interior-services');
    await expect(navbar).toHaveAttribute('data-state', 'solid');
    await expect(page.getByText('Complete Home Interior Design')).toBeVisible();

    // Navigate to Furniture Services
    await page.goto('/furniture-services');
    await expect(page.getByText('Beds and Bedroom Furniture')).toBeVisible();
  });

  test('redirects unauthenticated admin access to login', async ({ page }) => {
    await page.goto('/admin');
    await expect(page).toHaveURL(/\/admin\/login/);
  });
});
