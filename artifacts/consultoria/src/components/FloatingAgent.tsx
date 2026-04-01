import React, { useState, useRef, useEffect, useCallback } from 'react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  streaming?: boolean;
}

const BASE = import.meta.env.BASE_URL?.replace(/\/$/, '') || '';

async function createConversation(): Promise<number> {
  const res = await fetch(`${BASE}/api/gemini/conversations`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: 'Chat con Agente BENJACOB' }),
  });
  const data = await res.json();
  return data.id;
}

export const FloatingAgent: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: 'Hola, soy el Agente de Análisis de BENJACOB. ¿En qué puedo ayudarte hoy? Puedo responderte sobre nuestros servicios, metodología CRUZ™, casos de éxito o cualquier duda sobre ciencia de datos.',
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [conversationId, setConversationId] = useState<number | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (open && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [open]);

  const sendMessage = useCallback(async () => {
    const text = input.trim();
    if (!text || loading) return;

    setInput('');
    setLoading(true);

    setMessages((prev) => [...prev, { role: 'user', content: text }]);

    try {
      let convId = conversationId;
      if (!convId) {
        convId = await createConversation();
        setConversationId(convId);
      }

      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: '', streaming: true },
      ]);

      const controller = new AbortController();
      abortRef.current = controller;

      const res = await fetch(`${BASE}/api/gemini/conversations/${convId}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: text }),
        signal: controller.signal,
      });

      if (!res.body) throw new Error('No response body');

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() ?? '';

        for (const line of lines) {
          if (!line.startsWith('data: ')) continue;
          try {
            const json = JSON.parse(line.slice(6));
            if (json.done) {
              setMessages((prev) =>
                prev.map((m, i) =>
                  i === prev.length - 1 ? { ...m, streaming: false } : m
                )
              );
              break;
            }
            if (json.content) {
              setMessages((prev) =>
                prev.map((m, i) =>
                  i === prev.length - 1
                    ? { ...m, content: m.content + json.content }
                    : m
                )
              );
            }
          } catch {
            // ignore parse errors
          }
        }
      }
    } catch (err: unknown) {
      if ((err as Error)?.name !== 'AbortError') {
        setMessages((prev) => {
          const last = prev[prev.length - 1];
          if (last?.streaming) {
            return prev.slice(0, -1).concat({
              role: 'assistant',
              content: 'Lo siento, ocurrió un error. Por favor intenta de nuevo.',
            });
          }
          return prev;
        });
      }
    } finally {
      setLoading(false);
      abortRef.current = null;
    }
  }, [input, loading, conversationId]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <>
      {/* Floating button */}
      <button
        data-testid="button-agent-toggle"
        onClick={() => setOpen((v) => !v)}
        className={`fixed bottom-6 right-6 z-[100] w-14 h-14 rounded-full shadow-2xl flex items-center justify-center transition-all duration-500 ${
          open ? 'scale-90 rotate-45' : 'scale-100 rotate-0'
        }`}
        style={{
          background: 'linear-gradient(135deg, #007AFF, #5E5CE6, #FF2D55)',
        }}
        aria-label="Abrir agente IA"
      >
        {open ? (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        ) : (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            <circle cx="9" cy="10" r="1" fill="white" />
            <circle cx="12" cy="10" r="1" fill="white" />
            <circle cx="15" cy="10" r="1" fill="white" />
          </svg>
        )}
      </button>

      {/* Pulse ring */}
      {!open && (
        <span className="fixed bottom-6 right-6 z-[99] w-14 h-14 rounded-full animate-ping opacity-20"
          style={{ background: 'linear-gradient(135deg, #007AFF, #5E5CE6)' }} />
      )}

      {/* Chat panel */}
      <div
        className={`fixed bottom-24 right-6 z-[100] w-[360px] max-w-[calc(100vw-2rem)] rounded-3xl shadow-2xl flex flex-col overflow-hidden transition-all duration-500 origin-bottom-right ${
          open
            ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 scale-95 translate-y-4 pointer-events-none'
        }`}
        style={{
          backdropFilter: 'blur(24px)',
          background: 'rgba(255,255,255,0.75)',
          border: '1px solid rgba(255,255,255,0.8)',
          maxHeight: '520px',
        }}
      >
        {/* Header */}
        <div
          className="px-5 py-4 flex items-center gap-3 border-b"
          style={{ borderColor: 'rgba(0,0,0,0.06)' }}
        >
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: 'linear-gradient(135deg, #007AFF, #5E5CE6, #FF2D55)' }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
            </svg>
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-bold text-sm leading-tight" style={{ fontFamily: 'DM Sans, sans-serif' }}>Agente BENJACOB</div>
            <div className="text-xs flex items-center gap-1.5 mt-0.5" style={{ color: 'rgba(0,0,0,0.4)', fontFamily: 'DM Mono, monospace' }}>
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block" />
              Gemini 3.1 Pro · En línea
            </div>
          </div>
          <button
            onClick={() => {
              setMessages([{
                role: 'assistant',
                content: 'Hola, soy el Agente de Análisis de BENJACOB. ¿En qué puedo ayudarte hoy?',
              }]);
              setConversationId(null);
            }}
            className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-black/5 transition-colors"
            title="Nueva conversación"
            data-testid="button-new-conversation"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3" style={{ minHeight: 0, maxHeight: '340px' }}>
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-[85%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                  msg.role === 'user'
                    ? 'text-white rounded-br-md'
                    : 'text-gray-800 rounded-bl-md'
                }`}
                style={{
                  background:
                    msg.role === 'user'
                      ? 'linear-gradient(135deg, #007AFF, #5E5CE6)'
                      : 'rgba(0,0,0,0.05)',
                  fontFamily: 'DM Sans, sans-serif',
                  wordBreak: 'break-word',
                  whiteSpace: 'pre-wrap',
                }}
              >
                {msg.content}
                {msg.streaming && (
                  <span className="inline-block w-1.5 h-4 ml-1 rounded-sm animate-pulse"
                    style={{ background: 'linear-gradient(135deg, #007AFF, #5E5CE6)', verticalAlign: 'middle' }} />
                )}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Suggested questions - only show initially */}
        {messages.length === 1 && (
          <div className="px-4 pb-2 flex flex-col gap-1.5">
            {[
              '¿Qué es el Método CRUZ™?',
              '¿Cuáles son sus servicios principales?',
              '¿Cómo puedo medir el ROI de una consultoría?',
            ].map((q) => (
              <button
                key={q}
                onClick={() => { setInput(q); setTimeout(sendMessage, 50); }}
                className="text-left text-xs px-3 py-2 rounded-xl border transition-all hover:border-blue-300 hover:bg-blue-50"
                style={{
                  borderColor: 'rgba(0,0,0,0.08)',
                  color: 'rgba(0,0,0,0.6)',
                  fontFamily: 'DM Sans, sans-serif',
                  background: 'rgba(255,255,255,0.5)',
                }}
              >
                {q}
              </button>
            ))}
          </div>
        )}

        {/* Input */}
        <div
          className="px-4 py-3 border-t flex gap-2 items-end"
          style={{ borderColor: 'rgba(0,0,0,0.06)' }}
        >
          <input
            ref={inputRef}
            data-testid="input-chat-message"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Escribe tu pregunta..."
            disabled={loading}
            className="flex-1 bg-black/5 rounded-2xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-400/30 transition-all placeholder:text-black/30 disabled:opacity-50"
            style={{ fontFamily: 'DM Sans, sans-serif' }}
          />
          <button
            data-testid="button-send-message"
            onClick={sendMessage}
            disabled={!input.trim() || loading}
            className="w-9 h-9 rounded-2xl flex items-center justify-center flex-shrink-0 transition-all disabled:opacity-40 hover:scale-105 active:scale-95"
            style={{
              background: 'linear-gradient(135deg, #007AFF, #5E5CE6)',
            }}
          >
            {loading ? (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" className="animate-spin">
                <circle cx="12" cy="12" r="10" strokeOpacity="0.3" />
                <path d="M12 2a10 10 0 0 1 10 10" />
              </svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            )}
          </button>
        </div>

        {/* Footer label */}
        <div className="px-4 pb-3 text-center">
          <span className="text-xs" style={{ color: 'rgba(0,0,0,0.25)', fontFamily: 'DM Mono, monospace' }}>
            Powered by Gemini 3.1 Pro
          </span>
        </div>
      </div>
    </>
  );
};
