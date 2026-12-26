import { expect, rows, test } from './helpers.mjs';

test.describe('Màn 05 · Attack Simulation', () => {
  test('tải kịch bản, chuyển bước và hiển thị XSS như chữ', async ({ open }) => {
    const page = await open('pages/student/student-attack-sim.html?scenario=4', 'student');
    await expect(page.locator('[data-sim-diagram] .sim-node')).toHaveCount(4);
    await expect(page.locator('[data-sim-diagram] .sim-connection')).not.toHaveCount(0);
    await expect(page.getByRole('button', { name: 'Bước tiếp' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Tự chạy' })).toBeVisible();
    await page.getByRole('radio', { name: 'Chèn thẻ script' }).check();
    await expect(page.locator('.lane-attack')).toContainText('<script>layPhien()</script>');
    await expect(page.locator('.lane-attack script')).toHaveCount(0);
  });

  test('bật tắt phòng thủ và giữ đúng trạng thái khi đi tới bước bị chặn', async ({ open }) => {
    const page = await open('pages/student/student-attack-sim.html?scenario=1', 'student');
    await page.getByRole('radio', { name: 'Điều kiện luôn đúng' }).check();
    await page.locator('#control-toggle').check({ force: true });
    await page.getByRole('button', { name: 'Bước tiếp' }).click();
    await page.getByRole('button', { name: 'Bước tiếp' }).click();
    await expect(page.locator('.sim-result')).toContainText('Đã chặn ở bước 3');
    await page.locator('#control-toggle').uncheck({ force: true });
    await expect(page.locator('.sim-result')).toHaveCount(0);
    await expect(page.locator('.sim-head h2')).toContainText('3/5');
  });

  test('lưu lượt chạy thành công sau khi mô phỏng hoàn tất', async ({ open }) => {
    const page = await open('pages/student/student-attack-sim.html?scenario=1', 'student');
    for (let step = 0; step < 4; step += 1) await page.getByRole('button', { name: 'Bước tiếp' }).click();
    await expect(page.getByRole('button', { name: 'Lưu lượt chạy' })).toBeVisible();
    await page.getByRole('button', { name: 'Lưu lượt chạy' }).click();
    await expect(page.locator('.toast')).toContainText('Đã lưu lượt chạy');
    await expect.poll(async () => (await rows(page, 'progress')).some((row) => row.userId === 4 && row.kind === 'attackSim' && row.refId === 1 && row.status === 'completed')).toBe(true);
    expect(await rows(page, 'progress')).toEqual(expect.arrayContaining([
      expect.objectContaining({ userId: 4, kind: 'attackSim', refId: 1, status: 'completed' }),
    ]));
  });
});
