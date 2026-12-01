import { expect, test } from '@playwright/test'

test('displays the application homepage', async ({ page }) => {
  await page.goto('./')

  await expect(page).toHaveTitle('Fitness App')

  await expect(page.getByRole('heading', { name: 'Home', level: 1 })).toBeVisible()

  await expect(page.getByText('Personal workout tracking')).toBeVisible()
})
test('Navigates between primary pages', async ({ page }) => {
  await page.goto('./')
  await page.getByRole('link', { name: 'Workout' }).click()
  await expect(page).toHaveURL(/workout$/)
  await page.getByRole('link', { name: 'History' }).click()
  await expect(page.getByRole('heading', { name: 'History', level: 1 })).toBeVisible()
})
test('Preserves the current page after refreshing', async ({ page }) => {
  await page.goto('./')
  await page.getByRole('link', { name: 'History' }).click()
  await page.reload()
  await expect(page).toHaveURL(/history$/)
  await expect(page.getByRole('heading', { name: 'History', level: 1 })).toBeVisible()
})
