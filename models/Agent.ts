import { Schema, model, Document } from 'mongoose';

export type AgentStatus = 'available' | 'busy' | 'offline';

export interface IAgent extends Document {
  user: Schema.Types.ObjectId;
  status: AgentStatus;
}

const AgentSchema = new Schema<IAgent>({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  status: { type: String, enum: ['available', 'busy', 'offline'], default: 'offline' },
}, { timestamps: true });

export default model<IAgent>('Agent', AgentSchema);
