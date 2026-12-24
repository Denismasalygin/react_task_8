export interface User {
  id: string;
  email: string;
  createdAt?: string;
  role?: string;

  department?: {
    id: string;
    name: string;
  } | null;

  position?: {
    id: string;
    name: string;
  } | null;

  profile?: {
    first_name: string;
    last_name: string;
    full_name: string;
    avatar: string | null;
  } | null;
}
