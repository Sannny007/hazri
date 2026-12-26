import { Schema, model } from 'mongoose';

const schema = new Schema ({
  email: {
    type : String,
    required: true
  },
  purpose: {
    type: String,
    required: true,
  },
  codeHash: {
    type: String,
    required: true
  },
  expiresAt: {
    type: Date,
    required: true
  },
  attempts: {
    type: Number,
    default: 0,
  },
  lastSentAt: {
    type: Date,
    required: true
  },
  windowStart: {
    type: Date,
    required: true
  },
  sends: {
    type: Number,
    default: 1
  },
});


schema.index({ email: 1, purpose: 1 }, { unique: true });
schema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export const EmailCode = model("EmailCode", schema);