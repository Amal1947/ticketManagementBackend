import { Schema, model, Document } from 'mongoose';

export interface IMessage extends Document {
  ticket: Schema.Types.ObjectId;
  sender: Schema.Types.ObjectId;
  content: string;
  createdAt?: Date;
  updatedAt?: Date;
}

const MessageSchema = new Schema<IMessage>({
  ticket: { type: Schema.Types.ObjectId, ref: 'SupportTicket', required: true },
  sender: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  content: { type: String, required: true },
}, { timestamps: true });

export default model<IMessage>('Message', MessageSchema);
