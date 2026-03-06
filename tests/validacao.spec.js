
import { test, expect } from '@playwright/test';

test.describe('Validação de notas', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('não deve permitir cadastro com nota inválida', async ({ page }) => {

    await page.getByLabel(/nome/i).fill('Aluno Teste');
    await page.getByLabel(/nota 1/i).fill('15');
    await page.getByLabel(/nota 2/i).fill('20');
    await page.getByLabel(/nota 3/i).fill('30');

    await page.getByRole('button', { name: /cadastrar/i }).click();

    await expect(page.getByText(/nota/i)).toBeVisible();

  });

});
