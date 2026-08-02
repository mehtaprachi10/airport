import React, { useEffect, useMemo, useState } from 'react';
import { X, Send, Sparkles, MessageSquare } from 'lucide-react';
import { quickPrompts, generateAIOperationalAdvice } from '../../services/aiAssistant';

export const AiOpsPanel = ({ datasets, alerts, isOpen, onClose }) => {
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState('AI Ops is ready. Choose a quick prompt or ask for a tactical advisory.');
  const [streamed, setStreamed] = useState('');
  const [isThinking, setIsThinking] = useState(false);

  const handleAsk = (text) => {
    const finalPrompt = text || prompt;
    if (!finalPrompt.trim()) return;
    setIsThinking(true);
    setStreamed('');
    setPrompt(text || '');

    setTimeout(() => {
      const generated = generateAIOperationalAdvice(finalPrompt, datasets, alerts);
      setResponse(generated);
      setIsThinking(false);
    }, 450);
  };

  useEffect(() => {
    if (!response) return;
    setStreamed('');
    const chars = response.split('');
    let index = 0;

    const interval = setInterval(() => {
      setStreamed((prev) => prev + chars[index]);
      index += 1;
      if (index >= chars.length) {
        clearInterval(interval);
      }
    }, 10);

    return () => clearInterval(interval);
  }, [response]);

  const promptButtons = useMemo(
    () => quickPrompts.map((item) => ({ label: item, value: item })),
    [],
  );

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end bg-slate-950/80 backdrop-blur-sm px-4 py-6">
      <div className="w-full max-w-xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col">
        <div className="flex items-center justify-between px-5 py-4 bg-slate-950 border-b border-slate-800">
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-sky-400 font-bold font-mono">AI Operational Copilot</div>
            <h2 className="text-xl font-black text-slate-100">Slide-Out Assist Panel</h2>
          </div>
          <button onClick={onClose} className="p-2 rounded-full bg-slate-800 text-slate-300 hover:bg-slate-700 transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-4 overflow-y-auto max-h-[85vh]">
          <div className="grid gap-3 sm:grid-cols-2">
            {promptButtons.map((item) => (
              <button
                key={item.value}
                type="button"
                onClick={() => handleAsk(item.value)}
                className="rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-left text-xs text-slate-200 hover:border-sky-500 hover:bg-slate-900 transition"
              >
                <span className="font-semibold text-sky-300">{item.label}</span>
              </button>
            ))}
          </div>

          <div className="bg-slate-950 border border-slate-800 rounded-3xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="text-xs uppercase tracking-[0.3em] text-slate-400 font-semibold">Natural Language Query</div>
              <div className="inline-flex items-center gap-2 rounded-full bg-sky-500/10 px-3 py-1 text-[11px] text-sky-300 font-semibold">
                <Sparkles className="w-3.5 h-3.5" /> Mock AI Stream
              </div>
            </div>
            <div className="flex gap-2">
              <input
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Ask: What needs urgent ops attention?"
                className="flex-1 bg-slate-900 border border-slate-800 rounded-2xl px-4 py-3 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-sky-500"
              />
              <button
                type="button"
                onClick={() => handleAsk('')}
                className="inline-flex items-center gap-2 rounded-2xl bg-sky-500 px-4 py-3 text-slate-950 font-semibold hover:bg-sky-400 transition"
              >
                <Send className="w-4 h-4" /> Ask
              </button>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-800 bg-slate-950/90 p-4 min-h-[180px] text-sm font-mono text-slate-200">
            <div className="mb-3 flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-slate-500">
              <MessageSquare className="w-4 h-4" /> AI Assist Transcript
            </div>
            <div className="whitespace-pre-wrap break-words leading-6 text-slate-100">
              {isThinking ? 'Analyzing live system state...' : streamed || response}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};