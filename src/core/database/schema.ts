import { appSchema, tableSchema } from '@nozbe/watermelondb';

export const schema = appSchema({
  version: 1,
  tables: [
    tableSchema({
      name: 'messages',
      columns: [
        { name: 'text', type: 'string' },
        { name: 'sender_id', type: 'string', isIndexed: true },
        { name: 'receiver_id', type: 'string', isIndexed: true },
        { name: 'group_id', type: 'string', isIndexed: true },
        { name: 'created_at', type: 'number' },
        { name: 'is_synced', type: 'boolean' },
      ],
    }),
    tableSchema({
      name: 'tasks',
      columns: [
        { name: 'title', type: 'string' },
        { name: 'description', type: 'string' },
        { name: 'status', type: 'string' },
        { name: 'assigned_to', type: 'string', isIndexed: true },
        { name: 'due_date', type: 'number' },
      ],
    }),
    tableSchema({
      name: 'schedule_items',
      columns: [
        { name: 'title', type: 'string' },
        { name: 'start_time', type: 'number' },
        { name: 'end_time', type: 'number' },
        { name: 'location', type: 'string' },
        { name: 'category', type: 'string' },
      ],
    }),
  ],
});
