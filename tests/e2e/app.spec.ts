import { expect, test } from '@playwright/test'

test('displays the application homepage', async ({ page }) => {
  await page.goto('./')

  await expect(page).toHaveTitle('Fitness App')

  await expect(page.getByRole('heading', { name: 'Fitness App', level: 1 })).toBeVisible()

  await expect(page.getByText('Personal workout tracking')).toBeVisible()
})
