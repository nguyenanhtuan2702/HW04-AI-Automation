/**
 * Page object for the EShop user registration page (/register).
 *
 * The SUT's <label> elements are not linked to their inputs (no for/id), so
 * getByLabel() cannot be used. Each input is located through the form row
 * whose label has the exact visible text, which survives reordering of fields.
 */
export class RegisterPage {
  constructor(page) {
    this.page = page;
    this.form = page.locator('main form');
    this.heading = page.getByRole('heading', { name: 'Đăng Ký Tài Khoản' });
    this.submitButton = this.form.getByRole('button', { name: 'Đăng Ký' });
    // No role="alert" on the error box, so the red message container is the only hook.
    this.errorAlert = page.locator('main div[class*="bg-red"]');
  }

  field(labelText) {
    return this.form
      .locator('div')
      .filter({ has: this.page.locator('label', { hasText: new RegExp(`^${labelText}$`) }) })
      .locator('input');
  }

  get nameInput() { return this.field('Họ Tên'); }
  get emailInput() { return this.field('Email'); }
  get passwordInput() { return this.field('Mật khẩu'); }

  async open() {
    await this.page.goto('/register');
    await this.heading.waitFor();
  }

  async fill({ name, email, password }) {
    if (name !== undefined) await this.nameInput.fill(name);
    if (email !== undefined) await this.emailInput.fill(email);
    if (password !== undefined) await this.passwordInput.fill(password);
  }

  async submit() {
    await this.submitButton.click();
  }
}
