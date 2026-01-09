import { useState } from 'react';
import { Send, User, Bot } from 'lucide-react';
import Layout from '../../components/Layout';

interface Message {
  id: string;
  text: string;
  sender: 'patient' | 'doctor';
  timestamp: Date;
}

const ChatWithDoctor = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hello! How can I help you today?',
      sender: 'doctor',
      timestamp: new Date(),
    },
  ]);

  const [inputText, setInputText] = useState('');

  const quickReplies = [
    'I have a question about my medication',
    'I’m experiencing side effects',
    'When is my next appointment?',
    'How is my treatment progressing?',
  ];

  const handleSend = () => {
    if (!inputText.trim()) return;

    const patientMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'patient',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, patientMessage]);
    setInputText('');

    // Simulated doctor reply
    setTimeout(() => {
      const doctorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text:
          'Thank you for your message. I will review your case and get back to you shortly.',
        sender: 'doctor',
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, doctorMessage]);
    }, 1000);
  };

  const handleQuickReply = (text: string) => {
    setInputText(text);
  };

  return (
    <Layout>
      <div className="p-4 space-y-4 flex flex-col h-[calc(100vh-200px)]">
        <h1 className="text-xl font-bold text-gray-900">Chat with Doctor</h1>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto space-y-4 pb-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex items-start gap-3 ${
                message.sender === 'patient' ? 'flex-row-reverse' : ''
              }`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  message.sender === 'patient'
                    ? 'bg-green-100 text-green-600'
                    : 'bg-blue-100 text-blue-600'
                }`}
              >
                {message.sender === 'patient' ? (
                  <User className="w-4 h-4" />
                ) : (
                  <Bot className="w-4 h-4" />
                )}
              </div>

              <div
                className={`max-w-[70%] rounded-2xl px-4 py-2 ${
                  message.sender === 'patient'
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-100 text-gray-900'
                }`}
              >
                <p className="text-sm">{message.text}</p>
                <p
                  className={`text-xs mt-1 ${
                    message.sender === 'patient'
                      ? 'text-green-100'
                      : 'text-gray-500'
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
        </div>

        {/* Quick Replies */}
        {messages.length === 1 && (
          <div className="space-y-2">
            <p className="text-sm text-gray-600">Quick replies:</p>
            <div className="flex flex-wrap gap-2">
              {quickReplies.map((reply, index) => (
                <button
                  key={index}
                  onClick={() => handleQuickReply(reply)}
                  className="px-3 py-2 bg-white border border-gray-300 rounded-full text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  {reply}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <div className="flex items-center gap-2 pt-4 border-t">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type your message..."
            className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
          />
          <button
            onClick={handleSend}
            className="w-12 h-12 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-colors flex items-center justify-center"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </Layout>
  );
};

export default ChatWithDoctor;
