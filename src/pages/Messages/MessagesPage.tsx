import React, { useState } from 'react';
import { Send } from 'lucide-react';
import izabelaPhoto from '../../assets/images/izabela-piekut.jpg';

interface ChatMessage {
  id: string;
  sender: 'teacher' | 'parent';
  text: string;
  time: string;
}

export const MessagesPage: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm1',
      sender: 'teacher',
      text: 'Hi! Great session today—we practiced "sh" and "ch" digraphs with the sand tray and reading fluency jumped to 58 WPM.',
      time: '3:45 PM',
    },
    {
      id: 'm2',
      sender: 'parent',
      text: 'That is wonderful to hear! Should we practice the flashcards again before Thursday?',
      time: '4:02 PM',
    },
    {
      id: 'm3',
      sender: 'teacher',
      text: 'Yes, 5 minutes of the Visual & Tactile activities in the Practice tab will be plenty!',
      time: '4:05 PM',
    },
  ]);
  const [input, setInput] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    setMessages((prev) => [
      ...prev,
      {
        id: `m-${Date.now()}`,
        sender: 'parent',
        text: input.trim(),
        time: 'Just now',
      },
    ]);
    setInput('');
  };

  return (
    <div className="screen-enter flex h-full flex-col justify-between px-4 py-4">
      <div className="space-y-3">
        <div className="flex items-center gap-3 rounded-xl bg-light-surface-container-lowest p-3 shadow-xs ring-1 ring-light-outline-variant/40">
          <img
            src={izabelaPhoto}
            alt="Ms. Izabela Piekut"
            className="h-10 w-10 rounded-full object-cover object-top ring-2 ring-light-surface-container"
          />
          <div>
            <h1 className="font-headline text-sm font-semibold text-light-on-surface">
              Ms. Izabela Piekut
            </h1>
            <p className="text-[11px] text-success font-medium">
              Parent-Teacher Messaging
            </p>
          </div>
        </div>

        <div className="space-y-2.5 pb-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${
                msg.sender === 'parent' ? 'items-end' : 'items-start'
              }`}
            >
              <div
                className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                  msg.sender === 'parent'
                    ? 'bg-light-primary text-light-on-primary rounded-br-sm'
                    : 'bg-light-surface-container-lowest text-light-on-surface ring-1 ring-light-outline-variant/40 rounded-bl-sm'
                }`}
              >
                {msg.text}
              </div>
              <span className="mt-1 px-1 text-[10px] text-light-outline">
                {msg.time}
              </span>
            </div>
          ))}
        </div>
      </div>

      <form
        onSubmit={handleSend}
        className="mt-2 flex items-center gap-2 rounded-full bg-light-surface-container-lowest p-1.5 pl-4 shadow-xs ring-1 ring-light-outline-variant/50"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Message Ms. Piekut..."
          className="flex-1 bg-transparent text-xs text-light-on-surface placeholder:text-light-outline focus:outline-none"
        />
        <button
          type="submit"
          aria-label="Send message"
          className="flex h-8 w-8 items-center justify-center rounded-full bg-light-primary text-light-on-primary transition active:scale-95"
        >
          <Send className="h-3.5 w-3.5" />
        </button>
      </form>
    </div>
  );
};
