import { useState, useRef, useEffect } from 'react';
import { Send, Mic, MicOff, X, Minimize2, Maximize2, Bot, User } from 'lucide-react';
import toast from 'react-hot-toast';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}

interface AIChatBoxProps {
  isOpen: boolean;
  onClose: () => void;
  role?: 'doctor' | 'patient';
}

const AIChatBox = ({ isOpen, onClose, role = 'patient' }: AIChatBoxProps) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: role === 'doctor' 
        ? 'Hello Doctor! I\'m your AI assistant. How can I help you today?'
        : 'Hello! I\'m your AI health assistant. I can help you with medication reminders, answer questions about TB treatment, and provide health information. How can I assist you today?',
      sender: 'ai',
      timestamp: new Date(),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const synthesisRef = useRef<SpeechSynthesis | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Initialize Speech Recognition
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = window.SpeechRecognition || (window as any).webkitSpeechRecognition;
      const SpeechSynthesis = window.speechSynthesis;

      if (SpeechRecognition) {
        recognitionRef.current = new SpeechRecognition();
        recognitionRef.current.continuous = false;
        recognitionRef.current.interimResults = false;
        recognitionRef.current.lang = 'en-US';

        recognitionRef.current.onresult = (event: SpeechRecognitionEvent) => {
          const transcript = event.results[0][0].transcript;
          setInputText(transcript);
          setIsListening(false);
          handleSendMessage(transcript);
        };

        recognitionRef.current.onerror = (event: any) => {
          console.error('Speech recognition error:', event.error);
          setIsListening(false);
          toast.error('Voice recognition error. Please try again.');
        };

        recognitionRef.current.onend = () => {
          setIsListening(false);
        };
      }

      if (SpeechSynthesis) {
        synthesisRef.current = SpeechSynthesis;
      }
    }
  }, []);

  const startListening = () => {
    if (!recognitionRef.current) {
      toast.error('Voice recognition not supported in your browser');
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      setIsListening(true);
      recognitionRef.current.start();
      toast.success('Listening... Speak now');
    }
  };

  const speakText = (text: string) => {
    if (!synthesisRef.current) {
      toast.error('Text-to-speech not supported in your browser');
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.9;
    utterance.pitch = 1;
    utterance.volume = 1;
    synthesisRef.current.speak(utterance);
  };

  const getAIResponse = async (userMessage: string): Promise<string> => {
    // Simulate AI processing
    setIsProcessing(true);
    
    return new Promise((resolve) => {
      setTimeout(() => {
        const lowerMessage = userMessage.toLowerCase();
        
        if (role === 'doctor') {
          // Doctor-specific responses
          if (lowerMessage.includes('test result') || lowerMessage.includes('patient')) {
            resolve('I can help you review test results. Would you like me to analyze a specific patient\'s test data or provide general statistics?');
          } else if (lowerMessage.includes('medication') || lowerMessage.includes('prescription')) {
            resolve('I can assist with medication management. I can help you create treatment plans, check drug interactions, or provide dosing information.');
          } else if (lowerMessage.includes('device') || lowerMessage.includes('bluetooth')) {
            resolve('For device connectivity issues, ensure Bluetooth is enabled and the device is within range. I can help troubleshoot connection problems.');
          } else if (lowerMessage.includes('statistics') || lowerMessage.includes('report')) {
            resolve('I can generate reports and analyze trends. What type of report would you like to see?');
          } else {
            resolve('I\'m here to help with your medical practice. I can assist with test results, patient management, medication prescriptions, and device connectivity. What would you like help with?');
          }
        } else {
          // Patient-specific responses
          if (lowerMessage.includes('medication') || lowerMessage.includes('pill')) {
            resolve('I can help you with medication information. Remember to take your medications as prescribed, preferably at the same time each day. If you\'ve missed a dose, take it as soon as you remember, but never double up.');
          } else if (lowerMessage.includes('side effect') || lowerMessage.includes('symptom')) {
            resolve('If you\'re experiencing side effects, it\'s important to report them to your doctor. Common side effects include nausea, fatigue, and joint pain. If you have severe symptoms, seek immediate medical attention.');
          } else if (lowerMessage.includes('appointment') || lowerMessage.includes('visit')) {
            resolve('I can help you manage your appointments. You can schedule, reschedule, or view your upcoming appointments through the appointments section.');
          } else if (lowerMessage.includes('test') || lowerMessage.includes('result')) {
            resolve('Your test results show your treatment progress. Positive results indicate active infection, while negative results show improvement. Your doctor will review all results with you.');
          } else if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
            resolve('Hello! I\'m here to help you with your TB treatment journey. I can answer questions about medications, appointments, test results, and general health information.');
          } else {
            resolve('I\'m here to support your treatment. I can help with medication reminders, answer questions about TB, provide health information, and assist with appointments. What would you like to know?');
          }
        }
        
        setIsProcessing(false);
      }, 1000);
    });
  };

  const handleSendMessage = async (text?: string) => {
    const messageText = text || inputText.trim();
    if (!messageText) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: messageText,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');

    // Get AI response
    const aiResponse = await getAIResponse(messageText);
    
    const aiMessage: Message = {
      id: (Date.now() + 1).toString(),
      text: aiResponse,
      sender: 'ai',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, aiMessage]);
    
    // Auto-speak AI response
    speakText(aiResponse);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  if (!isOpen) return null;

  return (
    <div className={`fixed ${isMinimized ? 'bottom-4 right-4' : 'bottom-20 md:bottom-4 right-4 md:right-4'} z-50 w-full md:w-96 max-w-md shadow-2xl rounded-t-2xl md:rounded-2xl bg-white flex flex-col transition-all duration-300 ${isMinimized ? 'h-16' : 'h-[600px]'}`}>
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 md:from-green-600 md:to-green-700 rounded-t-2xl md:rounded-t-2xl p-4 flex items-center justify-between text-white">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-semibold">AI Assistant</h3>
            <p className="text-xs opacity-90">{role === 'doctor' ? 'Medical Assistant' : 'Health Assistant'}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsMinimized(!isMinimized)}
            className="p-1 hover:bg-white/20 rounded-lg transition-colors"
          >
            {isMinimized ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
          </button>
          <button
            onClick={onClose}
            className="p-1 hover:bg-white/20 rounded-lg transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {!isMinimized && (
        <>
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex items-start gap-3 ${
                  message.sender === 'user' ? 'flex-row-reverse' : ''
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    message.sender === 'user'
                      ? 'bg-blue-600 md:bg-green-600 text-white'
                      : 'bg-gray-200 text-gray-700'
                  }`}
                >
                  {message.sender === 'user' ? (
                    <User className="w-4 h-4" />
                  ) : (
                    <Bot className="w-4 h-4" />
                  )}
                </div>
                <div
                  className={`max-w-[75%] rounded-2xl px-4 py-2 ${
                    message.sender === 'user'
                      ? 'bg-blue-600 md:bg-green-600 text-white'
                      : 'bg-white text-gray-900 shadow-sm'
                  }`}
                >
                  <p className="text-sm whitespace-pre-wrap">{message.text}</p>
                  <p
                    className={`text-xs mt-1 ${
                      message.sender === 'user' ? 'text-blue-100 md:text-green-100' : 'text-gray-500'
                    }`}
                  >
                    {message.timestamp.toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                </div>
              </div>
            ))}
            {isProcessing && (
              <div className="flex items-center gap-2 text-gray-500">
                <Bot className="w-4 h-4" />
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-gray-200 bg-white">
            <div className="flex items-center gap-2">
              <button
                onClick={startListening}
                className={`p-2 rounded-lg transition-colors ${
                  isListening
                    ? 'bg-red-100 text-red-600 animate-pulse'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
                title="Voice Input"
              >
                {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
              </button>
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message or use voice..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 md:focus:ring-green-500 focus:border-transparent"
              />
              <button
                onClick={() => handleSendMessage()}
                disabled={!inputText.trim() || isProcessing}
                className="p-2 bg-blue-600 md:bg-green-600 text-white rounded-lg hover:bg-blue-700 md:hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-2 text-center">
              {isListening ? '🎤 Listening...' : 'Click mic icon to use voice input'}
            </p>
          </div>
        </>
      )}
    </div>
  );
};

// Extend Window interface for TypeScript
declare global {
  interface Window {
    SpeechRecognition: typeof SpeechRecognition;
    webkitSpeechRecognition: typeof SpeechRecognition;
  }
}

export default AIChatBox;

