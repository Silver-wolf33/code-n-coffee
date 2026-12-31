import mongoose from 'mongoose';
import { LIMITS } from '../middleware/validateContact.js';

// Only what the visitor typed is stored: no IP address, no browser details.
// MongoDB deletes each record automatically once "expiresAt" has passed.
const contactMessageSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, maxlength: LIMITS.name },
    email: { type: String, required: true, maxlength: LIMITS.email },
    subject: { type: String, required: true, maxlength: LIMITS.subject },
    message: { type: String, required: true, maxlength: LIMITS.message },
    expiresAt: { type: Date, required: true, index: { expires: 0 } },
  },
  { timestamps: true, versionKey: false },
);

export default mongoose.models.ContactMessage ||
  mongoose.model('ContactMessage', contactMessageSchema);
