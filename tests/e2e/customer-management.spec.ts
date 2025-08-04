import { test, expect } from '@playwright/test'

test.describe('Customer Management E2E', () => {
  test.beforeEach(async ({ page }) => {
    // Mock API responses
    await page.route('**/users', async route => {
      await route.fulfill({
        json: {
          clients: [
            { id: 1, name: 'John Doe', salary: 50000, companyValuation: 1000000 },
            { id: 2, name: 'Jane Smith', salary: 75000, companyValuation: 2000000 }
          ],
          totalPages: 1,
          currentPage: 1
        }
      })
    })
  })

  test('should complete full customer management flow', async ({ page }) => {
    await page.goto('/')
    
    // Welcome screen
    await expect(page.getByText('Welcome to Teddy')).toBeVisible()
    await page.getByRole('button', { name: 'Get Started' }).click()
    
    // Customer list
    await expect(page.getByText('Customer Management')).toBeVisible()
    await expect(page.getByText('John Doe')).toBeVisible()
    
    // Add new customer
    await page.getByRole('button', { name: 'Add New Customer' }).click()
    await expect(page.getByRole('dialog')).toBeVisible()
    
    // Fill form
    await page.getByLabel('Name').fill('Test Customer')
    await page.getByLabel('Salary').fill('60000')
    await page.getByLabel('Company Valuation').fill('1500000')
    
    // Mock create API
    await page.route('**/users', async route => {
      if (route.request().method() === 'POST') {
        await route.fulfill({
          json: { id: 3, name: 'Test Customer', salary: 60000, companyValuation: 1500000 }
        })
      }
    })
    
    await page.getByRole('button', { name: 'Create' }).click()
    
    // Verify customer was added
    await expect(page.getByText('Test Customer')).toBeVisible()
  })

  test('should handle responsive design', async ({ page }) => {
    // Test mobile viewport
    await page.setViewportSize({ width: 375, height: 667 })
    await page.goto('/')
    
    await expect(page.getByText('Welcome to Teddy')).toBeVisible()
    await page.getByRole('button', { name: 'Get Started' }).click()
    
    // Should work on mobile
    await expect(page.getByText('Customer Management')).toBeVisible()
  })

  test('should handle errors gracefully', async ({ page }) => {
    // Mock API error
    await page.route('**/users', async route => {
      await route.fulfill({ status: 500, body: 'Server Error' })
    })
    
    await page.goto('/')
    await page.getByRole('button', { name: 'Get Started' }).click()
    
    // Should show error state
    await expect(page.getByText('Failed to fetch customers')).toBeVisible()
  })
})