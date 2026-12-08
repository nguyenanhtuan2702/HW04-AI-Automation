/**
 * Page objects for the EShop shopping flow: home -> cart -> checkout.
 * The cart lives only in React state, so every step uses in-app navigation;
 * page.goto() after adding a product would empty the cart.
 */
export class HomePage {
  constructor(page) {
    this.page = page;
    this.cartLink = page.getByRole('banner').getByRole('link', { name: 'Giỏ hàng' });
    this.addToCartButtons = page.getByRole('main').getByRole('button', { name: 'Thêm vào giỏ' });
  }

  async addFirstProductToCart() {
    await this.addToCartButtons.first().click();
  }

  async openCart() {
    await this.cartLink.click();
    await this.page.getByRole('heading', { name: 'Giỏ Hàng', exact: true }).waitFor();
  }
}

export class CartPage {
  constructor(page) {
    this.page = page;
    this.checkoutButton = page.getByRole('button', { name: 'Tiến hành thanh toán' });
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
  }
}

export class CheckoutPage {
  constructor(page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'Xác Nhận Đơn Hàng' });
    // The only number input on the page; its <label> has no for/id link.
    this.totalInput = page.getByRole('main').getByRole('spinbutton');
    this.couponSection = page
      .locator('main div')
      .filter({ has: page.locator('label', { hasText: /^Mã Giảm Giá$/ }) })
      .last();
    this.codeInput = page.getByPlaceholder('Nhập mã giảm giá...');
    this.applyButton = page.getByRole('button', { name: 'Áp dụng' });
    this.successMessage = this.couponSection.getByText(/Áp dụng thành công/);
    this.savingLine = this.couponSection.getByText(/^Tiết kiệm:/);
    this.finalLine = this.couponSection.getByText(/^Thành tiền:/);
    this.grandTotal = page.getByText(/^Tổng thanh toán:/);
    this.confirmButton = page.getByRole('button', { name: 'Xác Nhận Thanh Toán' });
    this.paidHeading = page.getByRole('heading', { name: 'Thanh toán thành công!' });
    this.backHomeButton = page.getByRole('button', { name: 'Quay lại trang chủ' });
  }

  async waitForLoaded() {
    await this.heading.waitFor();
  }

  async setTotal(amount) {
    await this.totalInput.fill(String(amount));
  }

  async applyCode(code) {
    await this.codeInput.fill(code);
    await this.applyButton.click();
  }

  async confirmOrder() {
    await this.confirmButton.click();
    await this.paidHeading.waitFor();
  }
}
