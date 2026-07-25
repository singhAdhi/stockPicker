// src/modules/auth/auth.service.js

import bcrypt from "bcryptjs";
import prisma from "../../db/prisma.js";
import AppError from "../../utils/AppError.js";
import jwt from "jsonwebtoken";

const authService = {
  async register(email, password, name) {
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      throw new AppError("An account with this email already exists", 409);
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: { email, password: hashedPassword, name },
      select: {
        id: true,
        email: true,
        name: true,
        createdAt: true,
      },
    });

    return user;
  },

  async login(email, password) {
    // Step 1: Find user by email
    const user = await prisma.user.findUnique({
      where: { email },
    });

    // Step 2: If no user found, reject
    // Same message for wrong email and wrong password
    // Why? Attacker cannot tell which one is wrong
    if (!user) {
      throw new AppError("Invalid email or password", 401);
    }

    // Step 3: Compare submitted password with stored hash
    const isPasswordCorrect = await bcrypt.compare(password, user.password);

    if (!isPasswordCorrect) {
      throw new AppError("Invalid email or password", 401);
    }

    // Step 4: Generate JWT token
    const token = jwt.sign(
      {
        userId: user.id,
        email: user.email,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: process.env.JWT_EXPIRES_IN,
      },
    );

    // Step 5: Return token and user (without password)
    return {
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
      },
    };
  },

  async getMe(userId) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        name: true,
        createdAt: true,
      },
    });

    return user;
  },
};

export default authService;
