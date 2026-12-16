export type ChatEntry = {
  id: string;
  userId: string;
  name: string;
  text: string;
  sentAt: string;
};

export type ChatClientMessage =
  | { type: 'authenticate'; payload: { ticket: string } }
  | { type: 'chat'; payload: { text: string } };

export type ChatServerMessage =
  | { type: 'history'; payload: { messages: ChatEntry[] } }
  | { type: 'chat'; payload: ChatEntry }
  | { type: 'error'; payload: { message: string } };
