import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

const generateAccessToken = (userId) => {
  return jwt.sign({ userId }, env.jwtSecret, {
    expiresIn: '15m', // Short-lived access token
  });
};

const generateRefreshToken = (userId) => {
  return jwt.sign({ userId }, env.jwtRefreshSecret, {
    expiresIn: '7d', // Long-lived refresh token
  });
};

const setAccessTokenCookie = (res, token) => {
  res.cookie('jwt', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV !== 'development',
    sameSite: 'strict',
    maxAge: 15 * 60 * 1000, // 15 minutes
  });
}

export { generateAccessToken, generateRefreshToken, setAccessTokenCookie };
