'use client';

import { useEffect, useRef, useState } from 'react';
import { Mic, MicOff, VolumeX } from 'lucide-react';
import toast from 'react-hot-toast';

interface VoiceAssistantProps {
  role?: 'doctor' | 'patient';
}

const VoiceAssistant = ({ role = 'patient' }: VoiceAssistantProps) => {
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isEnabled, setIsEnabled] = useState(false);

  const recognitionRef = useRef<any>(null);
  const synthesisRef = useRef<SpeechSynthesis | null>(null);

  const manuallyStoppedRef = useRef(false);
  const recognitionActiveRef = useRef(false);

  /* ---------- SAFE HELPERS ---------- */

  const safeStartRecognition = () => {
    if (!recognitionRef.current) return;
    if (recognitionActiveRef.current) return;

    try {
      recognitionRef.current.start();
      recognitionActiveRef.current = true;
    } catch {}
  };

  const safeStopRecognition = () => {
    if (!recognitionRef.current) return;
    if (!recognitionActiveRef.current) return;

    try {
      recognitionRef.current.stop();
    } catch {}

    recognitionActiveRef.current = false;
  };

  /* ---------- INIT ---------- */

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      toast.error('Speech recognition not supported');
      return;
    }

    recognitionRef.current = new SpeechRecognition();
    synthesisRef.current = window.speechSynthesis;

    recognitionRef.current.continuous = true;
    recognitionRef.current.interimResults = false;
    recognitionRef.current.lang = 'en-US';

    recognitionRef.current.onresult = (event: any) => {
      const transcript =
        event.results[event.results.length - 1][0].transcript;
      handleVoiceCommand(transcript);
    };

    recognitionRef.current.onerror = () => {
      setIsListening(false);
      setIsEnabled(false);
      recognitionActiveRef.current = false;
    };

    recognitionRef.current.onend = () => {
      recognitionActiveRef.current = false;

      if (isEnabled && !manuallyStoppedRef.current && !isSpeaking) {
        setTimeout(safeStartRecognition, 400);
      }
    };

    return () => {
      safeStopRecognition();
      synthesisRef.current?.cancel();
    };
  }, [isEnabled, isSpeaking]);

  /* ---------- COMMAND HANDLER ---------- */

  const handleVoiceCommand = (command: string) => {
    const text = command.toLowerCase().trim();

    if (text.includes('dashboard') || text.includes('home')) {
      speak('Opening dashboard');
      window.location.href =
        role === 'doctor'
          ? '/doctor/dashboard'
          : '/patient/dashboard';
      return;
    }

    if (text.includes('patients') && role === 'doctor') {
      speak('Opening patient list');
      window.location.href = '/doctor/patients';
      return;
    }

    if (text.includes('medication') && role === 'patient') {
      speak('Opening medications');
      window.location.href = '/patient/medications';
      return;
    }

    if (text.includes('appointment')) {
      speak('Opening appointments');
      window.location.href =
        role === 'doctor'
          ? '/doctor/dashboard'
          : '/patient/appointments';
      return;
    }

    if (text.includes('settings')) {
      speak('Opening settings');
      window.location.href =
        role === 'doctor'
          ? '/doctor/settings'
          : '/patient/settings';
      return;
    }

    if (text.includes('help')) {
      speak(
        role === 'doctor'
          ? 'Say dashboard, patients, or settings'
          : 'Say dashboard, medications, or appointments'
      );
      return;
    }

    speak('Please say help or dashboard');
  };

  /* ---------- SPEAK ---------- */

  const speak = (message: string) => {
    if (!synthesisRef.current) return;

    // Stop recognition while speaking
    safeStopRecognition();

    setIsSpeaking(true);

    const utterance = new SpeechSynthesisUtterance(message);
    utterance.rate = 0.9;

    utterance.onend = () => {
      setIsSpeaking(false);
      if (isEnabled && !manuallyStoppedRef.current) {
        safeStartRecognition();
      }
    };

    synthesisRef.current.speak(utterance);
  };

  /* ---------- TOGGLE ---------- */

  const toggleListening = async () => {
    if (!recognitionRef.current) {
      toast.error('Voice recognition not supported');
      return;
    }

    /* 🔴 STOP */
    if (isListening) {
      manuallyStoppedRef.current = true;

      // Stop everything
      safeStopRecognition();
      synthesisRef.current?.cancel();
      setIsSpeaking(false);

      setIsListening(false);
      setIsEnabled(false);

      toast.success('Voice assistant stopped');
      return;
    }

    /* 🟢 START */
    try {
      await navigator.mediaDevices.getUserMedia({ audio: true });

      manuallyStoppedRef.current = false;
      setIsEnabled(true);
      setIsListening(true);

      safeStartRecognition();

      speak('Voice assistant activated. How can I help you?');
    } catch {
      toast.error('Microphone permission denied');
    }
  };

  const stopSpeaking = () => {
    synthesisRef.current?.cancel();
    setIsSpeaking(false);
  };

  /* ---------- UI ---------- */

  return (
    <div className="fixed bottom-24 md:bottom-6 left-4 z-40">
      <div className="flex flex-col gap-2">
        <button
          onClick={toggleListening}
          className={`w-14 h-14 rounded-full shadow-lg flex items-center justify-center text-white ${
            isListening
              ? 'bg-red-500 animate-pulse'
              : 'bg-green-600 hover:bg-green-700'
          }`}
          title={isListening ? 'Stop Voice Assistant' : 'Start Voice Assistant'}
        >
          {isListening ? <MicOff /> : <Mic />}
        </button>

        {isSpeaking && (
          <button
            onClick={stopSpeaking}
            className="w-14 h-14 rounded-full shadow-lg bg-gray-600 hover:bg-gray-700 text-white animate-pulse"
            title="Stop Speaking"
          >
            <VolumeX />
          </button>
        )}
      </div>
    </div>
  );
};

export default VoiceAssistant;
