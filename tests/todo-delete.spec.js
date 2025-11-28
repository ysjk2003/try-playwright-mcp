import { test, expect } from '@playwright/test';

test.describe('TodoMVC React - 삭제 기능 테스트', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    
    // 테스트용 todo 항목들 추가
    const todoInput = page.getByPlaceholder('What needs to be done?');
    const todos = ['삭제할 항목 1', '삭제할 항목 2', '삭제할 항목 3'];
    
    for (const todo of todos) {
      await todoInput.fill(todo);
      await todoInput.press('Enter');
    }
  });

  test('todo 항목을 삭제할 수 있다', async ({ page }) => {
    // 첫 번째 항목의 삭제 버튼 클릭 (×)
    const firstItem = page.locator('main list listitem').first();
    await firstItem.hover();
    
    // 삭제 버튼 클릭
    const deleteButton = firstItem.getByText('×');
    await deleteButton.click();
    
    // 항목이 삭제되었는지 확인
    await expect(page.getByText('삭제할 항목 1')).not.toBeVisible();
    await expect(page.getByText('2 items left!')).toBeVisible();
  });

  test('모든 항목을 삭제할 수 있다', async ({ page }) => {
    const items = page.locator('main list listitem');
    const count = await items.count();
    
    // 모든 항목 삭제
    for (let i = 0; i < count; i++) {
      const item = items.first();
      await item.hover();
      await item.getByText('×').click();
    }
    
    // 목록이 비어있는지 확인
    const todoList = page.locator('main list');
    await expect(todoList).toBeEmpty();
  });
});
