
export const profileOptions = [
    { label: 'Myself', value: 'Self' },
    { label: 'My son', value: 'Son' },
    { label: 'My daughter', value: 'Daughter' },
    { label: 'My brother', value: 'Brother' },
    { label: 'My sister', value: 'Sister' },
    { label: 'Relative / friend', value: 'Relative' }
];
export const registrationTestData = {
    email: 'qa-test@example.com',
    password: 'Test@12345'
};
export const invalidEmails = [
    'invalidemail',
    'test@',
    '@example.com',
    'test example@example.com',
    'test@@example.com'
];
export const passwordBoundaryData = [
    { password: 'Test@12', expectedValid: false },
    { password: 'Test@123', expectedValid: true },
    { password: 'Test@1234', expectedValid: true }
];
