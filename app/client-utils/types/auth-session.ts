type User = {
  id: string;
  name: string;
  email: string;
  emailVerified: boolean;
  image: string | null;
  firstName: string;
  middleName: string | null;
  lastName: string;
  gender: string;
  role: string;
  createdAt: string;
  updatedAt: string;
};

export default interface AuthSession {
  id: string;
  expiresAt: string;
  token: string;
  createdAt: string;
  updatedAt: string;
  ipAddress?: string;
  userAgent?: string;
  userId: string;
  user?: User;
}
