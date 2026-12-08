export interface AuthCredentials {
  email: string;
  password: string;
}

export type LoginCredentials = AuthCredentials;
export type SignupCredentials = AuthCredentials;
