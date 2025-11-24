import { defineStore } from 'pinia';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'tool';
  content: string;
  createdAt: string;
  metadata?: Record<string, any>;
}

export interface ChatSession {
  id: string;
  title: string;
  model: string;
  createdAt: string;
  updatedAt: string;
  messages: ChatMessage[];
}

export const useChatStore = defineStore('chat', {
  state: () => ({
    sessions: [] as ChatSession[],
    currentSessionId: '' as string
  }),
  getters: {
    currentSession(state): ChatSession | undefined {
      return state.sessions.find((s) => s.id === state.currentSessionId);
    }
  },
  actions: {
    createSession(title = '新对话', model = 'default') {
      const now = new Date().toISOString();
      const session: ChatSession = {
        id: `session_${Date.now()}`,
        title,
        model,
        createdAt: now,
        updatedAt: now,
        messages: []
      };
      this.sessions.unshift(session);
      this.currentSessionId = session.id;
    },
    switchSession(id: string) {
      this.currentSessionId = id;
    },
    appendMessage(message: Omit<ChatMessage, 'id' | 'createdAt'>) {
      if (!this.currentSession) {
        this.createSession();
      }
      const now = new Date().toISOString();
      const msg: ChatMessage = {
        id: `msg_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
        createdAt: now,
        ...message
      };
      this.currentSession!.messages.push(msg);
      this.currentSession!.updatedAt = now;
    }
  }
});


