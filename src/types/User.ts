export type User = {
  id: number;
  username: string ;
  vocation: string ;
  level: number ;
  password: string ;
};

export type AuthResult = {
  message?: string,
  token?: string,
  status: number,
};