import { Page } from '@playwright/test';
import { BILLING, CARD } from '../data/testData';

export class CheckoutPage {
  constructor(private page: Page) {}

  async fillBilling() {
    await this.page.getByTestId('street').fill(BILLING.street);
    await this.page.getByTestId('city').fill(BILLING.city);
    await this.page.getByTestId('state').fill(BILLING.state);
    await this.page.getByTestId('country').selectOption(BILLING.country);    
    await this.page.getByTestId('postal_code').fill(BILLING.postal_code);
    await this.page.getByTestId('house_number').fill(BILLING.house_number);
    await this.page.getByTestId('proceed-3').click();
  }

  async payByCreditCard() {
    await this.page.getByTestId('payment-method').selectOption('credit-card');
    await this.page.getByTestId('credit_card_number').fill(CARD.number);
    await this.page.getByTestId('expiration_date').fill(CARD.expiry);
    await this.page.getByTestId('cvv').fill(CARD.cvv);
    await this.page.getByTestId('card_holder_name').fill(CARD.holder);
    await this.page.getByTestId('finish').click();
  }
}