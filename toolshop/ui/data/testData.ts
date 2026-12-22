export const BASE_URL = 'https://practicesoftwaretesting.com';

export const CUSTOMER = {
  email: 'customer@practicesoftwaretesting.com',
  password: 'welcome01',
};

export const newUser = () => ({
  firstName: 'Test',
  lastName: 'User',
  dob: '1995-05-20',
  street: '12 Nguyen Trai',
  postal_code: '100000',
  city: 'Hanoi',
  state: 'HN',
  country: 'VN',
  phone: '0987654321',
  email: `qa_${Date.now()}@example.com`,
  password: 'Str0ng!Passw0rd#2026',
});

export const BILLING = {
  street: '12 Nguyen Trai',
  city: 'Hanoi',
  state: 'HN',
  country: 'VN',
  postal_code: '100000',
  house_number: '12',
};

export const CARD = {
  number: '1111-1111-1111-1111',
  expiry: '12/2030',
  cvv: '123',
  holder: 'Test User',
};