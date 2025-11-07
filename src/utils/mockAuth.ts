// Mock authentication utilities - simulates backend authentication

export type UserRole = "admin" | "citizen" | "politician" | "moderator";

export interface User {
  email: string;
  password: string;
  fullName: string;
  phone?: string;
  role: UserRole;
  adminKey?: string;
}

export interface AuthResult {
  success: boolean;
  role: UserRole;
  email: string;
  fullName: string;
}

// Mock database - in-memory storage
const mockDB: User[] = [];

// Hard-coded admin credentials for demo
const ADMIN_CREDENTIALS = {
  email: "admin@fedf.gov",
  password: "Admin@123",
  adminKey: "123456",
  fullName: "System Administrator",
  role: "admin" as UserRole,
};

// Initialize with admin user
if (mockDB.length === 0) {
  mockDB.push(ADMIN_CREDENTIALS);
}

export const signUp = async (user: Omit<User, "adminKey">): Promise<void> => {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 900));

  // Check if user already exists
  const existingUser = mockDB.find((u) => u.email === user.email);
  if (existingUser) {
    throw new Error("An account with this email already exists");
  }

  // Add user to mock database
  mockDB.push(user);
};

export const signIn = async (credentials: {
  email: string;
  password: string;
  role: UserRole;
  adminKey?: string;
}): Promise<AuthResult> => {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 900));

  const { email, password, role, adminKey } = credentials;

  // Special handling for admin role
  if (role === "admin") {
    if (!adminKey) {
      throw new Error("Admin key is required for admin sign in");
    }

    if (
      email === ADMIN_CREDENTIALS.email &&
      password === ADMIN_CREDENTIALS.password &&
      adminKey === ADMIN_CREDENTIALS.adminKey
    ) {
      return {
        success: true,
        role: "admin",
        email: ADMIN_CREDENTIALS.email,
        fullName: ADMIN_CREDENTIALS.fullName,
      };
    } else {
      throw new Error("Invalid admin credentials");
    }
  }

  // For non-admin roles, find user in mock database
  const user = mockDB.find(
    (u) => u.email === email && u.password === password && u.role === role
  );

  if (!user) {
    throw new Error("Invalid email, password, or role");
  }

  return {
    success: true,
    role: user.role,
    email: user.email,
    fullName: user.fullName,
  };
};

export const signOut = (): void => {
  localStorage.removeItem("authSession");
  sessionStorage.removeItem("authSession");
};

export const getCurrentUser = (): AuthResult | null => {
  const sessionData =
    localStorage.getItem("authSession") ||
    sessionStorage.getItem("authSession");

  if (!sessionData) {
    return null;
  }

  try {
    return JSON.parse(sessionData);
  } catch {
    return null;
  }
};

export const saveSession = (
  user: AuthResult,
  rememberMe: boolean = false
): void => {
  const storage = rememberMe ? localStorage : sessionStorage;
  storage.setItem("authSession", JSON.stringify(user));
};
