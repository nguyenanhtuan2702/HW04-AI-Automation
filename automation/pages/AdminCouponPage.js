/**
 * Page object for the admin "Mã Giảm Giá" tab (frontend-admin, FR-17).
 *
 * The sidebar entries are plain <li> elements with onClick (no link/button
 * role), so the tab is opened through the list item with the exact text.
 * Form inputs have no labels; their placeholders are the only stable hooks.
 */
export class AdminCouponPage {
  constructor(page) {
    this.page = page;
    this.navItem = page.getByRole('listitem').filter({ hasText: /^Mã Giảm Giá$/ });
    this.heading = page.getByRole('heading', { name: 'Quản lý Mã Giảm Giá' });
    this.form = page.locator('form').filter({ has: page.getByRole('heading', { name: 'Tạo mã giảm giá mới' }) });
    this.codeInput = this.form.getByPlaceholder('Mã coupon (VD: SAVE10)');
    this.typeSelect = this.form.getByRole('combobox');
    // The value placeholder changes with the selected type.
    this.valueInput = this.form.getByPlaceholder(/^(Giá trị %|Số tiền)/);
    this.minInput = this.form.getByPlaceholder('Đơn tối thiểu (₫)');
    this.expiryInput = this.form.getByPlaceholder('Ngày hết hạn');
    this.maxUsesInput = this.form.getByPlaceholder('Số lần dùng tối đa/người');
    this.submitButton = this.form.getByRole('button', { name: 'Tạo mã' });
    this.table = page.getByRole('table');
  }

  /** Open the admin app with an already-issued admin token and go to the tab. */
  async open(adminToken) {
    await this.page.addInitScript((token) => {
      window.localStorage.setItem('adminToken', token);
    }, adminToken);
    await this.page.goto('/');
    await this.navItem.click();
    await this.heading.waitFor();
  }

  fieldInput(field) {
    return {
      code: this.codeInput,
      discount_value: this.valueInput,
      min_order_amount: this.minInput,
      expired_at: this.expiryInput,
      max_uses_per_user: this.maxUsesInput
    }[field];
  }

  async fillForm(input) {
    await this.typeSelect.selectOption(input.type);
    await this.codeInput.fill(input.code);
    await this.valueInput.fill(String(input.discount_value));
    await this.minInput.fill(String(input.min_order_amount));
    if (input.expired_at) await this.expiryInput.fill(input.expired_at);
    await this.maxUsesInput.fill(String(input.max_uses_per_user));
  }

  /** Table row whose first cell is exactly this code. */
  rowFor(code) {
    return this.table.getByRole('row').filter({
      has: this.page.getByRole('cell', { name: code, exact: true })
    });
  }
}
