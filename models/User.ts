import { Schema, model, Document } from 'mongoose';

export type UserRole = 'customer' | 'agent' | 'admin';

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  role: UserRole;
}

const UserSchema = new Schema<IUser>({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['customer', 'agent', 'admin'], required: true },
}, { timestamps: true });

export default model<IUser>('User', UserSchema);
