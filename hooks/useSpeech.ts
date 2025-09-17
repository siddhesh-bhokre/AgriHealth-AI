import { useState, useRef, useCallback, useEffect } from 'react';

// FIX: Add type definitions for the Web Speech API to resolve TypeScript errors.
// These APIs are not part of the standard TypeScript DOM library.
interface SpeechRecognition extends EventTarget {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onstart: () => void;
  onresult: (event: SpeechRecognitionEvent) => void;
  onerror: (event: SpeechRecognitionErrorEvent) => void;
  onend: () => void;
  start: () => void;
  stop: () => void;
}

interface SpeechRecognitionEvent extends Event {
  results: SpeechRecognitionResultList;
}

interface SpeechRecognitionErrorEvent extends Event {
  error: string;
}

interface SpeechRecognitionResultList {
  [index: number]: SpeechRecognitionResult;
  length: number;
}

interface SpeechRecognitionResult {
  [index: number]: SpeechRecognitionAlternative;
  length: number;
}

interface SpeechRecognitionAlternative {
  transcript: string;
}

declare global {
  interface Window {
    SpeechRecognition: new () => SpeechRecognition;
    webkitSpeechRecognition: new () => SpeechRecognition;
  }
}

// Polyfill for browsers that support it under a different name
// FIX: Renamed variable to avoid shadowing the `SpeechRecognition` interface type.
const SpeechRecognitionAPI = window.SpeechRecognition || window.webkitSpeechRecognition;

interface UseSpeechProps {
  onTranscript: (transcript: string) => void;
}

export const useSpeech = ({ onTranscript }: UseSpeechProps) => {
  const [isListening, setIsListening] = useState(false);
  const [speechError, setSpeechError] = useState<string | null>(null);
  // FIX: Use the `SpeechRecognition` interface for the ref type.
  const recognitionRef = useRef<SpeechRecognition | null>(null);

  const startListening = useCallback((lang: string) => {
    // FIX: Use the renamed variable.
    if (!SpeechRecognitionAPI) {
      setSpeechError("Speech recognition is not supported in this browser.");
      return;
    }

    if (isListening) return;

    try {
      // FIX: Use the renamed variable to create a new instance.
      const recognition = new SpeechRecognitionAPI();
      recognition.lang = lang;
      recognition.interimResults = false;
      recognition.continuous = false;
      recognitionRef.current = recognition;

      recognition.onstart = () => {
        setIsListening(true);
        setSpeechError(null);
      };

      // FIX: Use the strongly-typed event.
      recognition.onresult = (event: SpeechRecognitionEvent) => {
        const transcript = event.results[0][0].transcript;
        onTranscript(transcript);
      };

      // FIX: Use the strongly-typed event.
      recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
        if (event.error === 'network') {
          setSpeechError("Voice service is facing a temporary issue. Please type your message.");
        } else {
          setSpeechError(`Speech recognition error: ${event.error}`);
        }
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.start();
    } catch (error) {
        setSpeechError("Failed to start speech recognition.");
        setIsListening(false);
    }
  }, [isListening, onTranscript]);

  const stopListening = useCallback(() => {
    if (recognitionRef.current && isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    }
  }, [isListening]);

  const speak = useCallback((text: string, lang: string) => {
    if (!window.speechSynthesis) {
        console.error("Speech synthesis not supported.");
        return;
    }
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = 1;
    utterance.pitch = 1;
    window.speechSynthesis.cancel(); // Cancel any ongoing speech
    window.speechSynthesis.speak(utterance);
  }, []);

  useEffect(() => {
    // Cleanup on unmount
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      window.speechSynthesis.cancel();
    };
  }, []);


  return { isListening, speechError, startListening, stopListening, speak };
};
