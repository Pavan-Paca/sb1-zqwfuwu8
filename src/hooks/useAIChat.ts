import { useState, useCallback } from 'react';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { ChatMessage } from '../types/dashboard';

const genAI = new GoogleGenerativeAI('AIzaSyChW4IttUidEy7uK_s74nlNU23kVxqcfGA');

export const useAIChat = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      content: 'Hello! I\'m your AI analytics assistant. I can help you analyze your marketing data, explain trends, and provide insights. Try asking me about your campaign performance or any anomalies you\'ve noticed.',
      type: 'assistant',
      timestamp: new Date().toISOString(),
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = useCallback(async (content: string) => {
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      content,
      type: 'user',
      timestamp: new Date().toISOString(),
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });
      
      const prompt = `You are an AI analytics assistant for a digital marketing dashboard called ADmyBRAND Insights. 
      
Context: You're helping analyze marketing campaign performance, including metrics like:
- Revenue, conversions, CTR, CPC, ROAS
- Campaign performance across channels (Facebook, Google, Instagram, etc.)
- User acquisition and engagement metrics
- Anomaly detection and trend analysis

User question: ${content}

Please provide a helpful, concise response focused on marketing analytics insights. If the user asks about specific data, you can reference typical marketing scenarios and provide actionable recommendations.`;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();

      const assistantMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        content: text,
        type: 'assistant',
        timestamp: new Date().toISOString(),
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error('AI Chat Error:', error);
      const errorMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        content: 'I apologize, but I\'m having trouble processing your request right now. Please try again later.',
        type: 'assistant',
        timestamp: new Date().toISOString(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const clearMessages = useCallback(() => {
    setMessages([{
      id: '1',
      content: 'Hello! I\'m your AI analytics assistant. How can I help you analyze your marketing data today?',
      type: 'assistant',
      timestamp: new Date().toISOString(),
    }]);
  }, []);

  return {
    messages,
    sendMessage,
    clearMessages,
    isLoading,
  };
};