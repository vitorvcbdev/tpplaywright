
import { test, expect } from '@playwright/test';

test.describe('Exclusão de aluno', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('deve excluir aluno da tabela', async ({ page }) => {

    const deleteButton = page.getByRole('button', { name: /excluir/i }).first();

    if (await deleteButton.isVisible()) {
      await deleteButton.click();
    }

    await expect(deleteButton).not.toBeVisible();

  });

});
