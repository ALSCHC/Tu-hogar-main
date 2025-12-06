import { 
  createUserService, 
  LoginUserService, 
  getUserByEmailService, 
  updateLastLoginService 
} from "../services/user.services";

/* =============================
   1. Registrar usuario
============================= */
export interface RegisterUserInput {
  email: string;
  password: string;
  [key: string]: any; // si trae extra campos como profile, etc.
}

export async function registerUserController(data: RegisterUserInput) {
  if (!data.email || !data.password) {
    throw new Error("Email y contraseña son obligatorios");
  }

  const newUser = await createUserService(data);
  return newUser;
}

/* =============================
   2. Login
============================= */
export interface LoginUserInput {
  email: string;
  password: string;
}

export async function LoginUserController({ email, password }: LoginUserInput) {
  const { user, token } = await LoginUserService(email, password);

  await updateLastLoginService(user._id);

  return {
    message: "Login exitoso",
    user,
    token
  };
}

/* =============================
   3. Buscar usuario por email
============================= */
export async function getUserByEmailController(email: string) {
  const user = await getUserByEmailService(email);

  if (!user) {
    throw new Error("Usuario no encontrado");
  }

  return user;
}