import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { config } from '../../config';
import { Role } from '@doctalk/shared-types';

export const register = async (req: Request, res: Response): Promise<void> => {
  const { email, password, role = 'PATIENT', fullName, phone } = req.body;

  if (!email || !password) {
    res.status(400).json({ success: false, message: 'Email and password are required.' });
    return;
  }

  const token = jwt.sign(
    { id: 'u-' + Date.now(), email, role: role as Role },
    config.jwtSecret,
    { expiresIn: config.jwtExpiresIn as any }
  );

  res.status(201).json({
    success: true,
    message: 'User registered successfully',
    data: {
      token,
      user: {
        id: 'u-' + Date.now(),
        email,
        role,
        fullName,
        phone,
      },
    },
  });
};

export const login = async (req: Request, res: Response): Promise<void> => {
  const { email, password } = req.body;

  if (!email) {
    res.status(400).json({ success: false, message: 'Email is required.' });
    return;
  }

  let role: Role = 'PATIENT';
  if (email.includes('doctor') || email.includes('dr.')) role = 'DOCTOR';
  else if (email.includes('diag') || email.includes('suraksha')) role = 'DIAGNOSTIC_CENTER';
  else if (email.includes('admin')) role = 'ADMIN';

  const token = jwt.sign(
    { id: 'u-' + Date.now(), email, role },
    config.jwtSecret,
    { expiresIn: config.jwtExpiresIn as any }
  );

  res.json({
    success: true,
    message: 'Login successful',
    data: {
      token,
      user: {
        id: 'u-' + Date.now(),
        email,
        role,
      },
    },
  });
};

export const getMe = async (req: any, res: Response): Promise<void> => {
  res.json({
    success: true,
    data: req.user,
  });
};
