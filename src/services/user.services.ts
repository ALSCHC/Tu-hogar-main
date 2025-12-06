// src/services/user.services.ts
import User, { IUser } from "@/src/models/user.model";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";

/* =============================
   1. Crear Usuario
============================= */
export async function createUserService(data: Partial<IUser>) {
  const { email } = data;

  // Verificar si ya existe
  const existing = await User.findOne({ email });
  if (existing) {
    throw new Error("El email ya está registrado");
  }

  const user = new User(data);
  await user.save();

  return user;
}

/* =============================
   2. Login
============================= */
export async function LoginUserService(email: string, password: string) {
  const user = await User.findOne({ email });

  if (!user) {
    throw new Error("Credenciales inválidas");
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw new Error("Credenciales inválidas");
  }

  // Generar token JWT
  const token = jwt.sign(
    { id: user._id, email: user.email, role: user.role },
    process.env.JWT_SECRET || "changeme",
    { expiresIn: "7d" }
  );

  return { user, token };
}

/* =============================
   3. Obtener usuario por email
============================= */
export async function getUserByEmailService(email: string) {
  const user = await User.findOne({ email });

  return user;
}

/* =============================
   4. Actualizar último login
============================= */
export async function updateLastLoginService(userId: mongoose.Types.ObjectId) {
  await User.findByIdAndUpdate(userId, {
    lastlogin: new Date()
  });
}
