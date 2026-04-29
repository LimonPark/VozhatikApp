import { Model } from '@nozbe/watermelondb';
import { field, date, readonly } from '@nozbe/watermelondb/decorators';

export default class Message extends Model {
  static table = 'messages';

  @field('text') text!: string;
  @field('sender_id') senderId!: string;
  @field('receiver_id') receiverId!: string;
  @field('group_id') groupId!: string;
  @field('is_synced') isSynced!: boolean;

  @readonly @date('created_at') createdAt!: Date;
}
