import { Schema, model, Document } from 'mongoose';

export type UserRole = 'user' | 'admin';

export interface UserDocument extends Document {
  name: string;
  email: string;
  password: string;
  role: UserRole;
  bio?: string;
  avatarUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<UserDocument>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
    },
    role: {
      type: String,
      enum: ['user', 'admin'],
      default: 'user',
    },
    bio: {
      type: String,
      trim: true,
    },
    avatarUrl: {
      type: String,
    },
  },
  { timestamps: true },
);

const User = model<UserDocument>('User', userSchema);

export default User;
