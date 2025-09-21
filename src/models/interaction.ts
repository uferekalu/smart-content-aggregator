import mongoose, { Schema } from 'mongoose';

const InteractionSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  articleId: { type: Schema.Types.ObjectId, ref: 'Article', required: true },
  interactionType: { type: String, enum: ['view', 'like'], required: true },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model('Interaction', InteractionSchema);