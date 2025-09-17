import React, { useState, useCallback, useEffect } from 'react';
import { Header } from './components/Header';
import { ChatWindow } from './components/ChatWindow';
import { InputBar } from './components/InputBar';
import { TodoList } from './components/TodoList';
import { ErrorBanner } from './components/ErrorBanner';
import { SuggestionChips } from './components/SuggestionChips';
import { sendMessageToAI, initializeChat } from './services/geminiService';
import { useSpeech } from './hooks/useSpeech';
import type { Message, Todo, Suggestion } from './types';
import { Role, LanguageCode } from './types';
import { LANGUAGE_OPTIONS } from './constants';

const initialSuggestions: Suggestion[] = [
  { label: '🌱 Crop Tips', prompt: 'What crop is best for sandy soil in summer?' },
  { label: '💧 Water Saving', prompt: 'How can I save water while irrigating my farm?' },
  { label: '🌿 Organic Farming', prompt: 'What are the basics of organic farming?' },
  { label: '🌾 Soil Health', prompt: 'How do I improve my soil quality for vegetables?' },
];

// Helper to convert a file to a base64 string
const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => {
            const result = reader.result as string;
            // Remove the data URL prefix
            resolve(result.split(',')[1]);
        };
        reader.onerror = (error) => reject(error);
    });
};


const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: Role.MODEL,
      content: "Hello! I am your AgriHealth AI Assistant. I can provide consultations on smart agriculture and general wellness. How can I help you today? You can start by tapping a suggestion below."
    }
  ]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [currentLanguage, setCurrentLanguage] = useState<LanguageCode>(LanguageCode.ENGLISH);
  const [error, setError] = useState<string | null>(null);
  const [isTodoListOpen, setIsTodoListOpen] = useState<boolean>(false);
  const [todos, setTodos] = useState<Todo[]>([]);
  const [suggestions, setSuggestions] = useState<Suggestion[]>(initialSuggestions);
  const [isVoiceEnabled, setIsVoiceEnabled] = useState<boolean>(() => {
    // Load voice setting from localStorage, default to false
    return localStorage.getItem('agrihealth_voice_enabled') === 'true';
  });

  // Load todos from localStorage on initial render
  useEffect(() => {
    try {
      const storedTodos = localStorage.getItem('agrihealth_todos');
      if (storedTodos) {
        setTodos(JSON.parse(storedTodos));
      }
    } catch (e) {
      console.error("Failed to parse todos from localStorage", e);
    }
  }, []);

  // Save todos to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('agrihealth_todos', JSON.stringify(todos));
  }, [todos]);
  
  // Save voice setting to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('agrihealth_voice_enabled', String(isVoiceEnabled));
  }, [isVoiceEnabled]);

  const handleTranscript = useCallback((transcript: string) => {
    if (transcript) {
        handleSendMessage(transcript);
    }
  }, []);

  const { isListening, speechError, startListening, stopListening, speak } = useSpeech({
    onTranscript: handleTranscript,
  });

  useEffect(() => {
    initializeChat();
  }, []);

  useEffect(() => {
    if (speechError) {
      setError(speechError);
    }
  }, [speechError]);
  
  const handleSendMessage = async (text: string, imageFile?: File) => {
    if (!text.trim() && !imageFile) return;

    // Hide suggestions on first user interaction
    if (suggestions.length > 0) {
      setSuggestions([]);
    }
    
    let userMessage: Message;
    if (imageFile) {
        // Create a local URL for instant preview
        const imageUrl = URL.createObjectURL(imageFile);
        userMessage = { role: Role.USER, content: text, imageUrl };
    } else {
        userMessage = { role: Role.USER, content: text };
    }

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);
    setError(null);

    try {
        let imagePayload;
        if (imageFile) {
            const base64Image = await fileToBase64(imageFile);
            imagePayload = {
                mimeType: imageFile.type,
                data: base64Image,
            };
        }
        
      const { aiText, detectedLanguage } = await sendMessageToAI(text, currentLanguage, imagePayload);

      const aiMessage: Message = { role: Role.MODEL, content: aiText };
      setMessages((prev) => [...prev, aiMessage]);
      
      if (isVoiceEnabled) {
        speak(aiText, detectedLanguage);
      }

    } catch (e) {
      console.error("Failed to send message to AI:", e);
      setError("I'm having trouble connecting right now. Please try again later.");
    } finally {
      setIsLoading(false);
      // Clean up the object URL to avoid memory leaks
      if (userMessage.imageUrl) {
        URL.revokeObjectURL(userMessage.imageUrl);
      }
    }
  };

  const handleMicClick = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening(currentLanguage);
    }
  };
  
  const handleLanguageChange = (lang: LanguageCode) => {
    setCurrentLanguage(lang);
    if(isListening) {
      stopListening();
    }
  };
  
  const handleToggleVoice = () => setIsVoiceEnabled(prev => !prev);

  // Todo List Handlers
  const handleToggleTodoList = () => setIsTodoListOpen(!isTodoListOpen);
  const handleAddTask = (text: string) => {
    if (text.trim()) {
      const newTask: Todo = { id: Date.now(), text, completed: false };
      setTodos(prev => [...prev, newTask]);
    }
  };
  const handleToggleTodo = (id: number) => {
    setTodos(prev => prev.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };
  const handleDeleteTodo = (id: number) => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  };


  return (
    <div className="h-screen w-screen flex flex-col bg-transparent font-sans">
      <div id="app-background" className="fixed inset-0 -z-10" />
      <Header 
        currentLanguage={currentLanguage} 
        onLanguageChange={handleLanguageChange} 
        languageOptions={LANGUAGE_OPTIONS} 
        onToggleTodoList={handleToggleTodoList}
        isVoiceEnabled={isVoiceEnabled}
        onToggleVoice={handleToggleVoice}
      />
      <ErrorBanner message={error} onClose={() => setError(null)} />
       <TodoList 
        isOpen={isTodoListOpen}
        onClose={handleToggleTodoList}
        todos={todos}
        onAddTask={handleAddTask}
        onToggleTodo={handleToggleTodo}
        onDeleteTodo={handleDeleteTodo}
      />
      <main className="flex-grow flex flex-col relative">
        <div className="relative flex flex-col flex-grow h-full">
            <ChatWindow messages={messages} isLoading={isLoading} />
            <div className="fixed bottom-0 left-0 right-0 bg-slate-900/30 backdrop-blur-lg">
              {suggestions.length > 0 && (
                <SuggestionChips 
                  suggestions={suggestions} 
                  onSelectSuggestion={handleSendMessage} 
                />
              )}
              <InputBar
                onSendMessage={handleSendMessage}
                isListening={isListening}
                onMicClick={handleMicClick}
                isLoading={isLoading}
              />
            </div>
        </div>
      </main>
    </div>
  );
};

export default App;