
import { test, expect } from '@playwright/test';

test.describe('Busca de aluno', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('deve buscar aluno pelo nome', async ({ page }) => {

    await page.getByLabel(/buscar/i).fill('João');

    await expect(page.getByText(/joão/i)).toBeVisible();

  });

});
