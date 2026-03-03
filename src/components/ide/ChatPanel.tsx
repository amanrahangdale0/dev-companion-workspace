import { useApp } from '@/context/AppContext';
import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles } from 'lucide-react';

const ChatPanel = () => {
  const { chatMessages, sendMessageToAI } = useApp();
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  const handleSend = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    sendMessageToAI(trimmed);
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-full bg-ide-darkest">
      {/* Header */}
      <div className="h-9 flex items-center px-3 border-b border-border/40 flex-shrink-0">
        <Sparkles size={12} className="text-primary mr-2" />
        <span className="text-[11px] font-semibold text-muted-foreground/70 uppercase tracking-[0.1em]">AI Assistant</span>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto scrollbar-thin p-3 space-y-3 min-h-0">
        {chatMessages.map((msg, i) => (
          <div
            key={msg.id}
            className={`flex gap-2.5 animate-fade-in ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {msg.role === 'assistant' && (
              <div className="w-6 h-6 rounded-md bg-primary/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Bot size={13} className="text-primary" />
              </div>
            )}
            <div className={`max-w-[80%] px-3 py-2 text-[12px] leading-relaxed ${
              msg.role === 'user'
                ? 'bg-primary/90 text-primary-foreground rounded-2xl rounded-br-md'
                : 'bg-ide-medium/80 text-foreground/90 rounded-2xl rounded-bl-md border border-border/30'
            }`}>
              <p className="whitespace-pre-wrap">{msg.content}</p>
            </div>
            {msg.role === 'user' && (
              <div className="w-6 h-6 rounded-md bg-muted/50 flex items-center justify-center flex-shrink-0 mt-0.5">
                <User size={13} className="text-muted-foreground" />
              </div>
            )}
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input — sticky bottom */}
      <div className="p-2.5 border-t border-border/40 flex-shrink-0">
        <div className="flex gap-2 items-end">
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask the AI assistant..."
            className="flex-1 bg-ide-medium/60 text-foreground text-[12px] px-3 py-2 rounded-lg border border-border/40 outline-none focus:ring-1 focus:ring-primary/50 focus:border-primary/30 placeholder:text-muted-foreground/40 transition-all duration-150"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim()}
            className="bg-primary text-primary-foreground p-2 rounded-lg hover:bg-primary/85 disabled:opacity-20 disabled:cursor-not-allowed transition-all duration-150 active:scale-[0.95] ide-depth-1"
          >
            <Send size={13} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatPanel;
