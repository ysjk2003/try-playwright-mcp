import { test, expect } from '@playwright/test';

test.describe('TodoMVC React - 완료 기능 테스트', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    
    // 테스트용 todo 항목들 추가
    const todoInput = page.getByPlaceholder('What needs to be done?');
    const todos = ['항목 1', '항목 2', '항목 3'];
    
    for (const todo of todos) {
      await todoInput.fill(todo);
      await todoInput.press('Enter');
    }
  });

  test('todo 항목을 완료 처리할 수 있다', async ({ page }) => {
    // 첫 번째 항목의 체크박스 클릭
    const firstCheckbox = page.locator('main list listitem').first().locator('checkbox');
    await firstCheckbox.click();
    
    // 카운터가 업데이트되는지 확인
    await expect(page.getByText('2 items left!')).toBeVisible();
  });

  test('완료된 항목을 다시 활성화할 수 있다', async ({ page }) => {
    const firstCheckbox = page.locator('main list listitem').first().locator('checkbox');
    
    // 완료 처리
    await firstCheckbox.click();
    await expect(page.getByText('2 items left!')).toBeVisible();
    
    // 다시 활성화
    await firstCheckbox.click();
    await expect(page.getByText('3 items left!')).toBeVisible();
  });

  test('모든 항목을 한 번에 완료 처리할 수 있다', async ({ page }) => {
    // Toggle All 체크박스 클릭
    const toggleAll = page.getByLabel('❯ Toggle All Input');
    await toggleAll.click();
    
    // 모든 항목이 완료되었는지 확인
    await expect(page.getByText('0 items left!')).toBeVisible();
    await expect(page.getByText('Clear completed')).toBeEnabled();
  });
});
