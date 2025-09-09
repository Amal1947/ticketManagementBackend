import { Schema, model, Document } from 'mongoose';

export type TicketStatus = 0 | 1 | 2;
// 0 = open, 1 = in progress, 2 = closed by agent

export interface ISupportTicket extends Document {
  subject: string;
  message: string;
  customer: Schema.Types.ObjectId;
  agent?: Schema.Types.ObjectId;
  status: TicketStatus;
}

const SupportTicketSchema = new Schema<ISupportTicket>({
  subject: { type: String, required: true },
  message: { type: String, required: true },
  customer: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  agent: { type: Schema.Types.ObjectId, ref: 'Agent' },
  status: { type: Number, enum: [0, 1, 2], default: 0 },
}, { timestamps: true });

export default model<ISupportTicket>('SupportTicket', SupportTicketSchema);
