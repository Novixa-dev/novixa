import { test, expect, type Page } from '@playwright/test';

/**
 * The content side of the admin, end to end: what an owner edits must reach
 * the public site, and the partner ledger must keep exact money through its
 * whole lifecycle. Runs against the in-memory stores of the E2E server; the
 * same store contract is proven against PostgreSQL in
 * tests/content-store.integration.test.ts. Every record is uniquely named per
 * project because the three viewports share one server.
 */
const EMAIL = 'e2e-admin@novixa.test';
const PASSWORD = 'e2e-admin-password-not-a-secret';

async function signIn(page: Page) {
  await page.goto('/admin/login');
  await page.getByLabel(/Email|البريد الإلكتروني/).fill(EMAIL);
  await page.getByLabel(/Password|كلمة المرور/).fill(PASSWORD);
  await page.getByRole('button', { name: /Sign in|دخول/ }).click();
  await expect(page).toHaveURL(/\/admin$/);
}

/** Submits a modal form and waits for its server action to answer. */
async function submit(page: Page, form: ReturnType<Page['locator']>) {
  await Promise.all([
    page.waitForResponse((r) => r.request().method() === 'POST' && r.url().includes('/admin')),
    form.locator('button[type="submit"]').click(),
  ]);
}

test('an FAQ written in the admin reaches the public page only once published', async ({ page }, testInfo) => {
  const stamp = `${testInfo.project.name}-${Date.now()}`;
  const draftQ = `Draft question ${stamp}?`;
  const liveQ = `Published question ${stamp}?`;

  await signIn(page);
  for (const [question, status] of [
    [draftQ, 'draft'],
    [liveQ, 'published'],
  ] as const) {
    await page.goto('/admin/faq');
    await page.getByRole('button', { name: /Add New FAQ|إضافة سؤال جديد/ }).click();
    const form = page.locator('form:has([name="questionAr"])');
    await form.locator('[name="questionAr"]').fill(`سؤال ${stamp}؟`);
    await form.locator('[name="questionEn"]').fill(question);
    await form.locator('[name="answerAr"]').fill('إجابة اختبارية.');
    await form.locator('[name="answerEn"]').fill('A test answer.');
    await form.locator('[name="status"]').selectOption(status);
    await submit(page, form);
  }

  await page.goto('/en/faq');
  await expect(page.getByText(liveQ)).toBeVisible();
  await expect(page.getByText(draftQ)).toHaveCount(0);

  // Every change is in the audit trail, attributed to the signed-in admin.
  await page.goto('/admin/system');
  const trail = page.locator('section[aria-labelledby="audit-heading"]');
  await expect(trail.getByText(liveQ)).toBeVisible();
  await expect(trail.getByText(EMAIL).first()).toBeVisible();
});

test('a commission keeps exact cents and moves through review before it is paid', async ({ page }, testInfo) => {
  const partnerName = `Partner ${testInfo.project.name} ${Date.now()}`;

  await signIn(page);
  await page.goto('/admin/affiliates');
  await page.getByRole('button', { name: /Add New Partner|إضافة شريك جديد/ }).click();
  const partnerForm = page.locator('form:has([name="referralCode"])');
  await partnerForm.locator('[name="name"]').fill(partnerName);
  await partnerForm.locator('[name="email"]').fill('partner@example.com');
  await partnerForm.locator('[name="referralCode"]').fill(`NVX-${Date.now()}`);
  await partnerForm.locator('[name="rate"]').fill('30');
  await submit(page, partnerForm);

  await page.goto('/admin/affiliates');
  await page.getByRole('button', { name: /Record Sale|تسجيل صفقة/ }).click();
  const saleForm = page.locator('form:has([name="saleAmountUsd"])');
  const partnerValue = await saleForm.locator('[name="partnerId"] option', { hasText: partnerName }).getAttribute('value');
  await saleForm.locator('[name="partnerId"]').selectOption(partnerValue!);
  await saleForm.locator('[name="saleAmountUsd"]').fill('1234.56');
  await saleForm.locator('[name="commissionRate"]').fill('30');
  // The preview uses the same integer-cent arithmetic as the ledger.
  await expect(saleForm.getByText('USD 370.37')).toBeVisible();
  await submit(page, saleForm);

  await page.goto('/admin/affiliates');
  const row = page.locator('tr', { hasText: partnerName });
  await expect(row).toContainText('1,234.56');
  await expect(row).toContainText('370.37');
  await expect(row).toContainText(/Pending review|قيد المراجعة/);
  // Not payable until approved: the only forward move offered is approval.
  await expect(row.getByRole('button', { name: /Mark paid|تسجيل السداد/ })).toHaveCount(0);

  await Promise.all([
    page.waitForResponse((r) => r.request().method() === 'POST'),
    row.getByRole('button', { name: /^(Approve|اعتماد)$/ }).click(),
  ]);
  await expect(row).toContainText(/Approved|معتمدة/);
  await Promise.all([
    page.waitForResponse((r) => r.request().method() === 'POST'),
    row.getByRole('button', { name: /Mark paid|تسجيل السداد/ }).click(),
  ]);
  await expect(row).toContainText(/Paid|مدفوعة/);
});
