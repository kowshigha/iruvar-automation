
interface ProfileOption {
    id: string;
    label: string;
    value: string;
}

interface InvalidEmailData {
    id: string;
    email: string;
}

interface PasswordBoundaryData {
    id: string;
    password: string;
    expectedValid: boolean;
}

// Profile dropdown test data

export const profileOptions: ProfileOption[] = [
    { id: 'REG_006_1', label: 'Myself', value: 'Self' },
    { id: 'REG_006_2', label: 'My son', value: 'Son' },
    { id: 'REG_006_3', label: 'My daughter', value: 'Daughter' },
    { id: 'REG_006_4', label: 'My brother', value: 'Brother' },
    { id: 'REG_006_5', label: 'My sister', value: 'Sister' },
    { id: 'REG_006_6', label: 'Relative / friend', value: 'Relative' }
];

// Valid registration test data

export const registrationTestData = {
    email: 'qa-test@example.com',
    password: 'Test@12345'
};

// Invalid email test data

export const invalidEmails: InvalidEmailData[] = [
    { id: 'REG_022_1', email: 'invalidemail' },
    { id: 'REG_022_2', email: 'test@' },
    { id: 'REG_022_3', email: '@example.com' },
    { id: 'REG_022_4', email: 'test example@example.com' },
    { id: 'REG_022_5', email: 'test@@example.com' }
];

// Password boundary value test data

export const passwordBoundaryData: PasswordBoundaryData[] = [
    { id: 'REG_024_1', password: 'Test@12', expectedValid: false },
    { id: 'REG_024_2', password: 'Test@123', expectedValid: true },
    { id: 'REG_024_3', password: 'Test@1234', expectedValid: true }
];
