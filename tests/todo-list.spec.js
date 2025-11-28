import { test, expect } from '@playwright/test';

test.describe('TodoMVC React - 목록 추가 테스트', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('새로운 todo 항목을 추가할 수 있다', async ({ page }) => {
    const todoInput = page.getByPlaceholder('What needs to be done?');
    
    // 첫 번째 todo 추가
    await todoInput.fill('테스트 항목 1');
    await todoInput.press('Enter');
    
    // 목록에 항목이 추가되었는지 확인
    await expect(page.getByText('테스트 항목 1')).toBeVisible();
    await expect(page.getByText('1 item left!')).toBeVisible();
  });

  test('여러 개의 todo 항목을 연속으로 추가할 수 있다', async ({ page }) => {
    const todoInput = page.getByPlaceholder('What needs to be done?');
    const todos = ['테스트 항목 1', '테스트 항목 2', '테스트 항목 3'];
    
    // 여러 항목 추가
    for (const todo of todos) {
      await todoInput.fill(todo);
      await todoInput.press('Enter');
    }
    
    // 모든 항목이 목록에 표시되는지 확인
    for (const todo of todos) {
      await expect(page.getByText(todo)).toBeVisible();
    }
    
    // 남은 항목 수 확인
    await expect(page.getByText('3 items left!')).toBeVisible();
  });

  test('빈 텍스트로는 todo를 추가할 수 없다', async ({ page }) => {
    const todoInput = page.getByPlaceholder('What needs to be done?');
    
    // 빈 텍스트 입력
    await todoInput.fill('');
    await todoInput.press('Enter');
    
    // 목록이 비어있는지 확인
    const todoList = page.locator('main list');
    await expect(todoList).toBeEmpty();
  });

  test('공백만 있는 텍스트로는 todo를 추가할 수 없다', async ({ page }) => {
    const todoInput = page.getByPlaceholder('What needs to be done?');
    
    // 공백만 입력
    await todoInput.fill('   ');
    await todoInput.press('Enter');
    
    // 목록이 비어있는지 확인
    const todoList = page.locator('main list');
    await expect(todoList).toBeEmpty();
  });

  test('긴 텍스트도 todo로 추가할 수 있다', async ({ page }) => {
    const todoInput = page.getByPlaceholder('What needs to be done?');
    const longText = '이것은 매우 긴 텍스트입니다. '.repeat(10);
    
    await todoInput.fill(longText);
    await todoInput.press('Enter');
    
    // 긴 텍스트가 목록에 표시되는지 확인
    await expect(page.getByText(longText.trim())).toBeVisible();
  });

  test('특수문자가 포함된 todo를 추가할 수 있다', async ({ page }) => {
    const todoInput = page.getByPlaceholder('What needs to be done?');
    const specialChars = '테스트! @#$%^&*()_+-=[]{}|;:,.<>?';
    
    await todoInput.fill(specialChars);
    await todoInput.press('Enter');
    
    await expect(page.getByText(specialChars)).toBeVisible();
  });

  test('한글, 영문, 숫자가 혼합된 todo를 추가할 수 있다', async ({ page }) => {
    const todoInput = page.getByPlaceholder('What needs to be done?');
    const mixedText = 'Test123 테스트456';
    
    await todoInput.fill(mixedText);
    await todoInput.press('Enter');
    
    await expect(page.getByText(mixedText)).toBeVisible();
  });

  test('todo 추가 후 입력 필드가 비워진다', async ({ page }) => {
    const todoInput = page.getByPlaceholder('What needs to be done?');
    
    await todoInput.fill('테스트 항목');
    await todoInput.press('Enter');
    
    // 입력 필드가 비워졌는지 확인
    await expect(todoInput).toHaveValue('');
  });

  test('여러 항목 추가 시 카운터가 정확히 업데이트된다', async ({ page }) => {
    const todoInput = page.getByPlaceholder('What needs to be done?');
    
    // 5개 항목 추가
    for (let i = 1; i <= 5; i++) {
      await todoInput.fill(`항목 ${i}`);
      await todoInput.press('Enter');
      
      // 각 단계에서 카운터 확인
      await expect(page.getByText(`${i} item${i > 1 ? 's' : ''} left!`)).toBeVisible();
    }
  });
});
