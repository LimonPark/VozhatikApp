import { Database } from '@nozbe/watermelondb';
import SQLiteAdapter from '@nozbe/watermelondb/adapters/sqlite';

import { schema } from './schema';
import Message from './Message';
// Import other models here

const adapter = new SQLiteAdapter({
  schema,
  // (Optional) Database name
  dbName: 'VozhatikAppDB',
  // (Recommended) Handle multi-threading and migrations
  jsi: true, 
  onSetUpError: error => {
    console.error('Database failed to load', error);
  }
});

export const database = new Database({
  adapter,
  modelClasses: [
    Message,
    // Add other models here
  ],
});
