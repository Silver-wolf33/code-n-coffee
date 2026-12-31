import mongoose from 'mongoose';

/** Connects to MongoDB if a URI is configured. The site still works without it. */
export async function connectDatabase(uri) {
  if (!uri) {
    console.log('[db] MONGODB_URI not set - messages will not be saved to a database.');
    return false;
  }

  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 8000 });
    console.log('[db] Connected to MongoDB.');
    return true;
  } catch (error) {
    // Never print the URI: it can contain a password.
    console.error(`[db] Could not connect to MongoDB (${error.name}).`);
    console.error('[db] Check that MongoDB is running, MONGODB_URI is correct and your IP is allowed.');
    return false;
  }
}

export function databaseStatus() {
  return mongoose.connection.readyState === 1 ? 'connected' : 'not connected';
}
