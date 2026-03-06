
import { test, expect } from '@playwright/test';

test.describe('Cadastro de aluno', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('deve cadastrar um aluno com notas válidas', async ({ page }) => {

    await page.getByLabel(/nome/i).fill('João Silva');
    await page.getByLabel(/nota 1/i).fill('8');
    await page.getByLabel(/nota 2/i).fill('7');
    await page.getByLabel(/nota 3/i).fill('9');

    await page.getByRole('button', { name: /cadastrar/i }).click();

    await expect(page.getByText('João Silva')).toBeVisible();
  });

});
