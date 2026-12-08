/**
 * Page object for the EShop user sign-in page (/login).
 * The SUT labels the email field "Username" and renders the password as a text
 * input; inputs are located by their form row for the same reason as RegisterPage.
 */
export class LoginPage {
  constructor(page) {
    this.page = page;
    this.form = page.locator('main form');
    this.submitButton = this.form.getByRole('button', { name: 'Sign In' });
  }

  field(labelText) {
    return this.form
      .locator('div')
      .filter({ has: this.page.locator('label', { hasText: new RegExp(`^${labelText}$`) }) })
      .locator('input');
  }

  async open() {
    await this.page.goto('/login');
    await this.submitButton.waitFor();
  }

  async signIn(email, password) {
    await this.field('Username').fill(email);
    await this.field('Mật khẩu').fill(password);
    await this.submitButton.click();
  }
}
