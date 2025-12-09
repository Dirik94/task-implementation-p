export const SWAG_LABS = {
  BASE_URL: 'https://www.saucedemo.com',
  LOGIN_URL: 'https://www.saucedemo.com/',
  INVENTORY_URL: 'https://www.saucedemo.com/inventory.html',
  CART_URL: 'https://www.saucedemo.com/cart.html',
  CHECKOUT_URL: 'https://www.saucedemo.com/checkout-step-one.html',
  CHECKOUT_COMPLETE_URL: 'https://www.saucedemo.com/checkout-complete.html',
};

export const TEST_USERS = {
  STANDARD_USER: {
    username: 'standard_user',
    password: 'secret_sauce',
  },
};

export const TEST_ITEMS = {
  SAUCE_LABS_BACKPACK: {
    name: 'Sauce Labs Backpack',
    id: 'sauce-labs-backpack',
    addToCartButtonSelector: 'button[data-test="add-to-cart-sauce-labs-backpack"]',
    removeButtonSelector: 'button[data-test="remove-sauce-labs-backpack"]',
    price: '$29.99',
  },
  SAUCE_LABS_BIKE_LIGHT: {
    name: 'Sauce Labs Bike Light',
    id: 'sauce-labs-bike-light',
    addToCartButtonSelector: 'button[data-test="add-to-cart-sauce-labs-bike-light"]',
    removeButtonSelector: 'button[data-test="remove-sauce-labs-bike-light"]',
    price: '$9.99',
  },
};

export const CHECKOUT_DATA = {
  FIRST_NAME: 'John',
  LAST_NAME: 'Doe',
  POSTAL_CODE: '12345',
};

export const EXPECTED_MESSAGES = {
  THANK_YOU: 'Thank you for your order!',
  SUCCESS_CONFIRMATION: 'Your order has been dispatched, and will arrive just as fast as the pony can get there!',
};

export const TIMEOUTS = {
  ELEMENT_WAIT: 5000,
  PAGE_LOAD: 10000,
  NAVIGATION: 5000,
};
