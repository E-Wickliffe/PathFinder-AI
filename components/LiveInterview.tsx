
import React, { useState, useRef } from 'react';
import { Mic, Play, Square, Loader2, Volume2, AlertCircle } from 'lucide-react';
import { getGeminiClient } from '../services/geminiService';
import { decode, decodeAudioData, createBlob } from '../utils/audioHelper';
import { Modality, LiveServerMessage } from '@google/genai';

const LiveInterview: React.FC = () => {
  const [isActive, setIsActive] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [transcription, setTranscription] = useState<string[]>([]);
  
  const audioContextRef = useRef<AudioContext | null>(null);
  const outAudioContextRef = useRef<AudioContext | null>(null);
  const scriptProcessorRef = useRef<ScriptProcessorNode | null>(null);
  const nextStartTimeRef = useRef<number>(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());

  const startSession = async () => {
    setIsConnecting(true);
    setError(null);
    try {
      const ai = getGeminiClient();
      
      // Initialize AudioContexts
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
      outAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      
      // Ensure contexts are running (browser policy requirement)
      if (audioContextRef.current.state === 'suspended') await audioContextRef.current.resume();
      if (outAudioContextRef.current.state === 'suspended') await outAudioContextRef.current.resume();

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

      const sessionPromise = ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-09-2025',
        callbacks: {
          onopen: () => {
            console.log('Live session opened successfully');
            setIsConnecting(false);
            setIsActive(true);
            
            // Start capturing and sending audio only after connection is confirmed
            const source = audioContextRef.current!.createMediaStreamSource(stream);
            scriptProcessorRef.current = audioContextRef.current!.createScriptProcessor(4096, 1, 1);
            
            scriptProcessorRef.current.onaudioprocess = (e) => {
              const inputData = e.inputBuffer.getChannelData(0);
              const pcmBlob = createBlob(inputData);
              // CRITICAL: Always use the promise to send to ensure we don't send to a half-open state
              sessionPromise.then(session => {
                session.sendRealtimeInput({ media: pcmBlob });
              });
            };
            
            source.connect(scriptProcessorRef.current);
            scriptProcessorRef.current.connect(audioContextRef.current!.destination);
          },
          onmessage: async (message: LiveServerMessage) => {
            // Handle text transcription
            if (message.serverContent?.outputTranscription) {
              setTranscription(prev => [...prev, message.serverContent.outputTranscription!.text]);
            }

            // Handle audio output
            const base64Audio = message.serverContent?.modelTurn?.parts?.[0]?.inlineData?.data;
            if (base64Audio && outAudioContextRef.current) {
              nextStartTimeRef.current = Math.max(nextStartTimeRef.current, outAudioContextRef.current.currentTime);
              const audioBuffer = await decodeAudioData(
                decode(base64Audio),
                outAudioContextRef.current,
                24000,
                1
              );
              const source = outAudioContextRef.current.createBufferSource();
              source.buffer = audioBuffer;
              source.connect(outAudioContextRef.current.destination);
              source.start(nextStartTimeRef.current);
              nextStartTimeRef.current += audioBuffer.duration;
              sourcesRef.current.add(source);
              source.onended = () => sourcesRef.current.delete(source);
            }

            // Handle interruption
            if (message.serverContent?.interrupted) {
              sourcesRef.current.forEach(s => {
                try { s.stop(); } catch (e) {}
              });
              sourcesRef.current.clear();
              nextStartTimeRef.current = 0;
            }
          },
          onclose: (e) => {
            console.log('Live session closed:', e);
            cleanup();
          },
          onerror: (e) => {
            console.error('Live API Error:', e);
            setError("Connection error. Please check your internet and try again.");
            cleanup();
          }
        },
        config: {
          responseModalities: [Modality.AUDIO],
          systemInstruction: "You are a senior hiring manager. Conduct a professional mock interview. Ask one targeted question at a time. Wait for the user to finish speaking.",
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Puck' } }
          },
          outputAudioTranscription: {},
          inputAudioTranscription: {}
        }
      });
      
      await sessionPromise;

    } catch (err: any) {
      console.error('Failed to start session:', err);
      setError(err.message || "Failed to connect to the AI service.");
      setIsConnecting(false);
    }
  };

  const cleanup = () => {
    if (scriptProcessorRef.current) {
      scriptProcessorRef.current.disconnect();
      scriptProcessorRef.current = null;
    }
    sourcesRef.current.forEach(s => {
      try { s.stop(); } catch (e) {}
    });
    sourcesRef.current.clear();
    setIsActive(false);
    setIsConnecting(false);
  };

  const stopSession = () => {
    cleanup();
    setTranscription([]);
  };

  return (
    <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm flex flex-col items-center text-center gap-6 max-w-4xl mx-auto">
      <div className={`p-6 rounded-full transition-all duration-500 ${isActive ? 'bg-red-50 text-red-600 ring-8 ring-red-50 animate-pulse' : 'bg-indigo-50 text-indigo-600'}`}>
        <Mic size={48} />
      </div>
      
      <div className="max-w-md">
        <h2 className="text-2xl font-bold text-slate-800">Mock Interview Coach</h2>
        <p className="text-slate-500 mt-2">
          Experience a real-time voice conversation. Our AI hiring manager will guide you through a professional interview.
        </p>
      </div>

      {error && (
        <div className="w-full p-4 bg-red-50 border border-red-100 text-red-700 rounded-2xl flex items-center gap-3 text-sm">
          <AlertCircle size={18} />
          {error}
        </div>
      )}

      <div className="w-full h-48 bg-slate-50 rounded-2xl p-6 overflow-y-auto border border-slate-100 text-left text-sm text-slate-600 leading-relaxed shadow-inner">
        {transcription.length === 0 ? (
          <div className="h-full flex items-center justify-center text-slate-400 italic">
            Interview transcription will appear here in real-time...
          </div>
        ) : (
          <div className="space-y-2">
            {transcription.map((text, idx) => (
              <p key={idx}>{text}</p>
            ))}
          </div>
        )}
      </div>

      <div className="flex gap-4">
        {!isActive ? (
          <button
            onClick={startSession}
            disabled={isConnecting}
            className="flex items-center gap-2 bg-indigo-600 text-white px-10 py-4 rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 disabled:opacity-50"
          >
            {isConnecting ? <Loader2 className="animate-spin" /> : <Play />}
            {isConnecting ? 'Establishing Connection...' : 'Start Mock Interview'}
          </button>
        ) : (
          <button
            onClick={stopSession}
            className="flex items-center gap-2 bg-slate-800 text-white px-10 py-4 rounded-2xl font-bold hover:bg-slate-900 transition-all shadow-lg"
          >
            <Square size={20} />
            End Session
          </button>
        )}
      </div>
      
      <div className="flex items-center gap-2 text-xs text-slate-400">
        <Volume2 size={12} />
        Ensure your microphone is enabled and speakers are on.
      </div>
    </div>
  );
};

export default LiveInterview;
