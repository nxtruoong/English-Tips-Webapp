import { test, expect } from '@playwright/test';

test('learner account registration, role display, separate data, logout and login work', async ({ page }) => {
  await page.goto('/#account');
  await expect(page.getByRole('heading', { name: 'Đăng nhập tài khoản' })).toBeVisible();
  await expect(page.locator('.role-badge')).toContainText('Người học');

  await page.getByLabel('Tên đăng nhập hoặc email').fill('minhanh.uit');
  await page.getByLabel('Tên hiển thị').fill('Minh Anh');
  await page.getByLabel('Mật khẩu').fill('matkhau123');
  await page.getByRole('button', { name: 'Tạo tài khoản Người học' }).click();

  await expect(page.getByRole('heading', { name: 'Tài khoản người học' })).toBeVisible();
  await expect(page.locator('.account-card')).toContainText('Minh Anh');
  await expect(page.locator('.account-card')).toContainText('Vai trò: Người học');

  // Mark one step inside account to confirm account-scoped progress.
  await page.goto('/#lesson/listening-1/theory');
  await page.getByRole('button', { name: 'Đánh dấu học xong', exact: true }).click();
  await expect(page.locator('.device-button')).toContainText('Đã lưu trên thiết bị này');

  // Community picks up display name + role tag.
  await page.goto('/#community');
  await page.getByRole('button', { name: 'Bạn muốn hỏi hoặc chia sẻ điều gì?' }).click();
  await expect(page.locator('.community-as')).toContainText('Minh Anh');
  await expect(page.locator('.community-as')).toContainText('Người học');

  // Logout switches back to guest with empty progress.
  await page.goto('/#account');
  await page.getByRole('button', { name: 'Đăng xuất' }).click();
  await expect(page.getByRole('heading', { name: 'Đăng nhập tài khoản' })).toBeVisible();

  // Log back in and verify saved progress returns.
  await page.getByLabel('Tên đăng nhập hoặc email').fill('minhanh.uit');
  await page.getByLabel('Mật khẩu').fill('matkhau123');
  await page.getByRole('button', { name: 'Đăng nhập', exact: true }).click();
  await expect(page.locator('.account-stats')).toContainText('1');
});

test('Overview presents no-pressure banner and distinct tracks for beginners vs intensive learners', async ({
  page,
}) => {
  const errors: string[] = [];
  page.on('pageerror', err => errors.push(err.message));

  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto('/#today');
    await expect(page.locator('.calm-banner')).toContainText('Học không áp lực');
    await expect(page.getByRole('heading', { name: 'Tài nguyên web theo nhu cầu học' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Người mới học hoặc mất gốc' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Người muốn học nhiều & luyện sâu' })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
  expect(errors).toEqual([]);
});

test('Courses and Practice use 4-skill task types without IELTS format branding', async ({ page }) => {
  await page.goto('/#courses');
  await expect(page.getByRole('heading', { name: /Bài học theo dạng bài/ })).toBeVisible();
  await expect(page.locator('.lesson-card')).toHaveCount(17);
  const courseText = await page.locator('main').innerText();
  expect(courseText).not.toMatch(/\bIELTS\b/i);
  expect(courseText).not.toMatch(/Part [1-4]\b/);
  expect(courseText).not.toMatch(/Task [1-2]\b/);

  await page.goto('/#practice');
  await expect(page.locator('.library-card')).toHaveCount(6);
  const practiceText = await page.locator('main').innerText();
  expect(practiceText).not.toMatch(/\bIELTS\b/i);
  expect(practiceText).not.toMatch(/Part 1\b/);
  expect(practiceText).not.toMatch(/Task [12]\b/);
});

test('Starter page supports IPA board, sentence frames, warm-up quiz, and slow audio controls', async ({
  page,
}) => {
  const errors: string[] = [];
  page.on('pageerror', err => errors.push(err.message));

  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto('/#starter');
    await expect(page.getByRole('heading', { name: 'Góc khởi động cho người mất gốc' })).toBeVisible();
    await expect(page.locator('.ipa-card')).toHaveCount(14);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }

  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.getByRole('tab', { name: /Mẫu câu sống còn/ }).click();
  await expect(page.locator('.frame-card')).toHaveCount(8);
  await page.locator('.frame-practice input').first().fill('My name is Minh. I study IT.');

  await page.getByRole('tab', { name: /Quiz khởi động/ }).click();
  await page
    .locator('.warmup-card')
    .first()
    .getByRole('button', { name: /Could you repeat/ })
    .click();
  await expect(page.locator('.warmup-card').first()).toContainText('Chính xác');

  await page.getByRole('button', { name: /Nạp bộ 15 từ mất gốc/ }).click();
  await expect(page.getByRole('status')).toContainText('Đã thêm 15 từ');

  // Verify slow audio speed control exists in Listening workspace.
  await page.goto('/#practice');
  await page.locator('.library-card').filter({ hasText: 'Westlake Sports Club' }).getByRole('button').click();
  await page.getByRole('button', { name: '0.75x chậm' }).click();
  await expect(page.getByRole('button', { name: '0.75x chậm' })).toHaveAttribute('aria-pressed', 'true');
  expect(errors).toEqual([]);
});
