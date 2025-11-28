import { test, expect } from '@playwright/test';

test.describe('TodoMVC React - 필터 기능 테스트', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    
    // 테스트용 todo 항목들 추가
    const todoInput = page.getByPlaceholder('What needs to be done?');
    const todos = ['활성 항목 1', '활성 항목 2', '완료할 항목'];
    
    for (const todo of todos) {
      await todoInput.fill(todo);
      await todoInput.press('Enter');
    }
    
    // 마지막 항목 완료 처리
    const lastCheckbox = page.locator('main list listitem').last().locator('checkbox');
    await lastCheckbox.click();
  });

  test('All 필터로 모든 항목을 볼 수 있다', async ({ page }) => {
    await page.getByRole('link', { name: 'All' }).click();
    
    await expect(page.getByText('활성 항목 1')).toBeVisible();
    await expect(page.getByText('활성 항목 2')).toBeVisible();
    await expect(page.getByText('완료할 항목')).toBeVisible();
  });

  test('Active 필터로 활성 항목만 볼 수 있다', async ({ page }) => {
    await page.getByRole('link', { name: 'Active' }).click();
    
    await expect(page.getByText('활성 항목 1')).toBeVisible();
    await expect(page.getByText('활성 항목 2')).toBeVisible();
    await expect(page.getByText('완료할 항목')).not.toBeVisible();
  });

  test('Completed 필터로 완료된 항목만 볼 수 있다', async ({ page }) => {
    await page.getByRole('link', { name: 'Completed' }).click();
    
    await expect(page.getByText('완료할 항목')).toBeVisible();
    await expect(page.getByText('활성 항목 1')).not.toBeVisible();
    await expect(page.getByText('활성 항목 2')).not.toBeVisible();
  });
});
