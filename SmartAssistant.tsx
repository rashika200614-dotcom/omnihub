
import React, { useState, useEffect, useRef } from 'react';
import { processSmartInput } from '../services/geminiService';
import { Category } from '../types';

interface SmartAssistantProps {
  onAction: (processed: { type: Category, data: any }) => void;
}

// Extend Window interface for SpeechRecognition
declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

const SmartAssistant: React.FC<SmartAssistantProps> = ({ onAction }) => {
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const [micError, setMicError] = useState<string | null>(null);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      recognition.onstart = () => {
        setIsListening(true);
        setMicError(null);
      };

      recognition.onresult = (event: any) => {
        const transcript = Array.from(event.results)
          .map((result: any) => result[0])
          .map((result: any) => result.transcript)
          .join('');
        setQuery(transcript);
      };

      recognition.onerror = (event: any) => {
        console.error('Speech recognition error', event.error);
        setIsListening(false);
        
        if (event.error === 'not-allowed') {
          setMicError('Microphone access denied. Please allow microphone permissions in your browser.');
          setShowTooltip(true);
        } else if (event.error === 'no-speech') {
          // Silently handle no speech
        } else {
          setMicError(`Speech error: ${event.error}`);
        }
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
    }
  }, []);

  const toggleListening = async () => {
    if (isListening) {
      recognitionRef.current?.stop();
    } else {
      setMicError(null);
      try {
        // Some browsers require explicit user gesture for permission prompt or re-prompt
        // requesting mic access explicitly can sometimes help clear the "not-allowed" state if the user reset it
        if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
           await navigator.mediaDevices.getUserMedia({ audio: true });
        }
        setQuery('');
        recognitionRef.current?.start();
      } catch (err: any) {
        console.error("Microphone access failed", err);
        if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
          setMicError('Microphone access denied. Please allow microphone permissions.');
        } else {
          setMicError('Could not access microphone.');
        }
        setShowTooltip(true);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim() || isLoading) return;

    setIsLoading(true);
    try {
      const result = await processSmartInput(query);
      if (result) {
        onAction(result);
        setQuery('');
        setMicError(null);
      }
    } catch (error) {
      console.error("Smart assistant failed", error);
    } finally {
      setIsLoading(false);
    }
  };

  const isSpeechSupported = !!(window.SpeechRecognition || window.webkitSpeechRecognition);

  return (
    <div className="relative group">
      <form onSubmit={handleSubmit} className="flex items-center">
        <div className="relative flex items-center w-full max-w-xs md:max-w-md">
          <div className="absolute left-3 text-indigo-500 z-10">
            {isLoading ? (
              <i className="fas fa-circle-notch fa-spin"></i>
            ) : (
              <i className="fas fa-magic"></i>
            )}
          </div>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setShowTooltip(true)}
            onBlur={() => setTimeout(() => setShowTooltip(false), 200)}
            placeholder={isListening ? "Listening..." : "Smart Add: 'Spent $5' or 'Note: Call boss'..."}
            className={`pl-10 pr-24 py-2.5 bg-slate-100 hover:bg-white focus:bg-white border-transparent focus:border-indigo-300 focus:ring-4 focus:ring-indigo-100 rounded-full w-full outline-none transition-all duration-200 text-sm font-medium ${isListening ? 'ring-2 ring-rose-400 bg-white placeholder-rose-400' : ''} ${micError ? 'border-rose-300 border-2' : ''}`}
          />
          
          <div className="absolute right-2 flex items-center space-x-1">
            {isSpeechSupported && (
              <button
                type="button"
                onClick={toggleListening}
                className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                  isListening 
                    ? 'bg-rose-500 text-white animate-pulse' 
                    : micError 
                      ? 'text-rose-500 bg-rose-50' 
                      : 'text-slate-400 hover:bg-slate-200 hover:text-indigo-600'
                }`}
                title={micError || "Voice Input"}
              >
                <i className={`fas ${isListening ? 'fa-microphone' : micError ? 'fa-microphone-slash' : 'fa-microphone-alt'}`}></i>
              </button>
            )}
            <button 
              type="submit"
              disabled={isLoading || !query.trim()}
              className="w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-sm"
            >
              <i className="fas fa-arrow-right text-xs"></i>
            </button>
          </div>
        </div>
      </form>

      {showTooltip && (
        <div className="absolute top-full right-0 mt-3 w-72 p-4 bg-white border border-slate-200 rounded-2xl shadow-xl z-50 animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs font-bold text-indigo-600 uppercase tracking-wider">AI Smart Input</p>
            {isSpeechSupported && !micError && (
              <span className="text-[10px] text-rose-500 font-bold bg-rose-50 px-2 py-0.5 rounded-full">Voice Ready</span>
            )}
            {micError && (
              <span className="text-[10px] text-rose-600 font-bold bg-rose-50 px-2 py-0.5 rounded-full">Mic Error</span>
            )}
          </div>
          
          {micError ? (
            <div className="p-3 bg-rose-50 rounded-xl border border-rose-100 mb-3">
              <p className="text-xs text-rose-700 font-medium leading-relaxed">
                <i className="fas fa-exclamation-circle mr-2"></i>
                {micError}
              </p>
              <p className="text-[10px] text-rose-500 mt-2">
                Tip: Click the lock icon in your browser address bar to reset permissions.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex items-start space-x-2">
                <span className="bg-emerald-50 text-emerald-600 p-1.5 rounded-lg"><i className="fas fa-hand-holding-usd text-[10px]"></i></span>
                <p className="text-xs text-slate-500 leading-relaxed italic">"Received $1000 from Freelance"</p>
              </div>
              <div className="flex items-start space-x-2">
                <span className="bg-rose-50 text-rose-600 p-1.5 rounded-lg"><i className="fas fa-wallet text-[10px]"></i></span>
                <p className="text-xs text-slate-500 leading-relaxed italic">"Spent $20 on groceries today"</p>
              </div>
              <div className="flex items-start space-x-2">
                <span className="bg-amber-50 text-amber-600 p-1.5 rounded-lg"><i className="fas fa-sticky-note text-[10px]"></i></span>
                <p className="text-xs text-slate-500 leading-relaxed italic">"Note: Project meeting at 3pm"</p>
              </div>
              <div className="flex items-start space-x-2">
                <span className="bg-indigo-50 text-indigo-600 p-1.5 rounded-lg"><i className="fas fa-check-circle text-[10px]"></i></span>
                <p className="text-xs text-slate-500 leading-relaxed italic">"Buy milk priority high"</p>
              </div>
            </div>
          )}
          
          {!micError && (
            <div className="mt-4 pt-3 border-t border-slate-50">
              <p className="text-[10px] text-slate-400 text-center font-medium">Click the microphone to use voice commands</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SmartAssistant;
