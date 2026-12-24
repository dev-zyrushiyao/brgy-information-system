/** @deprecated only used on standard Register CRUD; please use the AuthSession Type instead (app\client-utils\types\auth-session.ts).*/
type User = {
  password: string;
  middleName: string | null;
  firstName: string;
  lastName: string;
  gender: string;
  email: string;
  id: string;
  role: string;
  createdAt: Date;
  updatedAt: Date;
};

export default User;
