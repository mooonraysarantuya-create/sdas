// Authentication utilities

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  createdAt: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
}

const AUTH_STORAGE_KEY = 'mindcare_auth';
const USERS_STORAGE_KEY = 'mindcare_users';

// Get all users from storage
const getAllUsers = (): User[] => {
  try {
    const users = localStorage.getItem(USERS_STORAGE_KEY);
    return users ? JSON.parse(users) : [];
  } catch (error) {
    console.error('Error reading users:', error);
    return [];
  }
};

// Save users to storage
const saveUsers = (users: User[]) => {
  try {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
  } catch (error) {
    console.error('Error saving users:', error);
  }
};

// Get current auth state
export const getAuthState = (): AuthState => {
  try {
    const authData = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!authData) {
      return { isAuthenticated: false, user: null };
    }
    return JSON.parse(authData);
  } catch (error) {
    console.error('Error reading auth state:', error);
    return { isAuthenticated: false, user: null };
  }
};

// Save auth state
const saveAuthState = (state: AuthState) => {
  try {
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.error('Error saving auth state:', error);
  }
};

// Register new user
export const registerUser = (
  name: string,
  email: string,
  password: string,
  phone?: string
): { success: boolean; message: string; user?: User } => {
  try {
    const users = getAllUsers();
    
    // Check if email already exists
    const existingUser = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (existingUser) {
      return { success: false, message: 'Энэ имэйл хаяг аль хэдийн бүртгэлтэй байна' };
    }

    // Create new user
    const newUser: User = {
      id: Date.now().toString(),
      name,
      email: email.toLowerCase(),
      phone,
      createdAt: new Date().toISOString()
    };

    // Save password (in real app, this should be hashed!)
    const passwords = getPasswords();
    passwords[newUser.id] = password;
    savePasswords(passwords);

    // Save user
    users.push(newUser);
    saveUsers(users);

    // Auto login
    const authState: AuthState = {
      isAuthenticated: true,
      user: newUser
    };
    saveAuthState(authState);

    return { success: true, message: 'Амжилттай бүртгэгдлээ', user: newUser };
  } catch (error) {
    console.error('Error registering user:', error);
    return { success: false, message: 'Бүртгэл амжилтгүй боллоо' };
  }
};

// Login user
export const loginUser = (
  email: string,
  password: string
): { success: boolean; message: string; user?: User } => {
  try {
    const users = getAllUsers();
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    
    if (!user) {
      return { success: false, message: 'Имэйл эсвэл нууц үг буруу байна' };
    }

    // Check password
    const passwords = getPasswords();
    if (passwords[user.id] !== password) {
      return { success: false, message: 'Имэйл эсвэл нууц үг буруу байна' };
    }

    // Login successful
    const authState: AuthState = {
      isAuthenticated: true,
      user
    };
    saveAuthState(authState);

    return { success: true, message: 'Амжилттай нэвтэрлээ', user };
  } catch (error) {
    console.error('Error logging in:', error);
    return { success: false, message: 'Нэвтрэх амжилтгүй боллоо' };
  }
};

// Logout user
export const logoutUser = () => {
  try {
    const authState: AuthState = {
      isAuthenticated: false,
      user: null
    };
    saveAuthState(authState);
  } catch (error) {
    console.error('Error logging out:', error);
  }
};

// Update user profile
export const updateUserProfile = (
  userId: string,
  updates: Partial<Pick<User, 'name' | 'phone'>>
): { success: boolean; message: string; user?: User } => {
  try {
    const users = getAllUsers();
    const userIndex = users.findIndex(u => u.id === userId);
    
    if (userIndex === -1) {
      return { success: false, message: 'Хэрэглэгч олдсонгүй' };
    }

    // Update user
    users[userIndex] = {
      ...users[userIndex],
      ...updates
    };
    saveUsers(users);

    // Update auth state
    const authState = getAuthState();
    if (authState.user && authState.user.id === userId) {
      authState.user = users[userIndex];
      saveAuthState(authState);
    }

    return { success: true, message: 'Мэдээлэл шинэчлэгдлээ', user: users[userIndex] };
  } catch (error) {
    console.error('Error updating profile:', error);
    return { success: false, message: 'Мэдээлэл шинэчлэх амжилтгүй боллоо' };
  }
};

// Password management (simplified - in real app use proper encryption!)
const PASSWORDS_STORAGE_KEY = 'mindcare_passwords';

const getPasswords = (): Record<string, string> => {
  try {
    const passwords = localStorage.getItem(PASSWORDS_STORAGE_KEY);
    return passwords ? JSON.parse(passwords) : {};
  } catch (error) {
    console.error('Error reading passwords:', error);
    return {};
  }
};

const savePasswords = (passwords: Record<string, string>) => {
  try {
    localStorage.setItem(PASSWORDS_STORAGE_KEY, JSON.stringify(passwords));
  } catch (error) {
    console.error('Error saving passwords:', error);
  }
};

// Change password
export const changePassword = (
  userId: string,
  oldPassword: string,
  newPassword: string
): { success: boolean; message: string } => {
  try {
    const passwords = getPasswords();
    
    if (passwords[userId] !== oldPassword) {
      return { success: false, message: 'Хуучин нууц үг буруу байна' };
    }

    passwords[userId] = newPassword;
    savePasswords(passwords);

    return { success: true, message: 'Нууц үг амжилттай солигдлоо' };
  } catch (error) {
    console.error('Error changing password:', error);
    return { success: false, message: 'Нууц үг солих амжилтгүй боллоо' };
  }
};
