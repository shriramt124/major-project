'use client';

import { useState, useEffect, useRef } from 'react';
import { Send, User, Bot, Menu, X } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { api } from '@/utils/api';
import VoiceChat from '@/components/VoiceChat';
import ChatSidebar from '@/components/ChatSidebar';
import BreathingExercise from '@/components/BreathingExercise';
import { motion, AnimatePresence } from 'framer-motion';

export default function Chat() {
    const [messages, setMessages] = useState([
        {
            role: 'model',
            text: 'Hello. I am here to listen. How are you feeling today?',
        },
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [latestResponse, setLatestResponse] = useState('');
    const [user, setUser] = useState(null);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [showBreathing, setShowBreathing] = useState(false);

    const [sessionId, setSessionId] = useState('');

    const messagesEndRef = useRef(null);
    const router = useRouter();

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    // Helper to generate simple ID
    const generateId = () => Math.random().toString(36).substring(2, 15);

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const token = localStorage.getItem('token');
                const userData = localStorage.getItem('user');

                if (!token) {
                    router.push('/auth/login');
                    return;
                }

                if (userData) {
                    setUser(JSON.parse(userData));
                }

                // Get or create session ID
                let currentSession = localStorage.getItem('currentSessionId');
                if (!currentSession) {
                    currentSession = generateId();
                    localStorage.setItem('currentSessionId', currentSession);
                }
                setSessionId(currentSession);

                const history = await api.get(`/chat?sessionId=${currentSession}`, token);
                if (history && history.length > 0) {
                    setMessages(history);
                }
            } catch (error) {
                console.error('Error fetching chat history:', error);
            }
        };
        fetchHistory();
    }, [router]);

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = async (e, voiceText = null) => {
        e.preventDefault();
        const messageText = voiceText || input;
        if (!messageText.trim()) return;

        const userMessage = { role: 'user', text: messageText };
        setMessages((prev) => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        try {
            const token = localStorage.getItem('token');
            if (!token) {
                router.push('/auth/login');
                return;
            }

            const data = await api.post('/chat', { message: messageText, sessionId }, token);

            // Clean response of Markdown characters (asterisks, etc.)
            const cleanText = (text) => text.replace(/\*/g, '').replace(/#/g, '');
            const cleanedResponse = cleanText(data.response);

            const botMessage = {
                role: 'model',
                text: cleanedResponse,
            };
            setMessages((prev) => [...prev, botMessage]);
            setIsLoading(false);
            setLatestResponse(cleanedResponse);

        } catch (error) {
            console.error('Error sending message:', error);
            setIsLoading(false);
        }
    };



    const handleNewChat = async () => {
        if (!confirm('Start a new conversation? Your previous chat will be saved in history.')) return;

        try {
            // Generate new session ID
            const newSessionId = generateId();
            localStorage.setItem('currentSessionId', newSessionId);
            setSessionId(newSessionId);

            // Reset UI
            setMessages([{
                role: 'model',
                text: 'Hello. I am here to listen. How are you feeling today?',
            }]);
            setIsSidebarOpen(false);
        } catch (error) {
            console.error('Error starting new chat:', error);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        router.push('/auth/login');
    };

    return (
        <div className="flex h-screen bg-gray-50 overflow-hidden">
            {/* Breathing Exercise Overlay */}
            <AnimatePresence>
                {showBreathing && (
                    <BreathingExercise onComplete={() => setShowBreathing(false)} />
                )}
            </AnimatePresence>

            {/* Mobile Sidebar Overlay */}
            {isSidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/20 z-20 lg:hidden"
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <div className={`
                fixed lg:static inset-y-0 left-0 z-30 w-72 transform transition-transform duration-300 ease-in-out
                ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
            `}>
                <ChatSidebar
                    user={user}
                    onLogout={handleLogout}
                    onNewChat={handleNewChat}
                    onTriggerBreathing={() => {
                        setShowBreathing(true);
                        setIsSidebarOpen(false);
                    }}
                />
            </div>

            {/* Main Chat Area */}
            <div className="flex-1 flex flex-col h-full w-full relative">
                {/* Header */}
                <header className="flex items-center justify-between px-6 py-4 bg-white border-b border-gray-100 shadow-sm z-10">
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => setIsSidebarOpen(true)}
                            className="p-2 -ml-2 rounded-lg hover:bg-gray-100 text-gray-600 lg:hidden"
                        >
                            <Menu size={24} />
                        </button>
                        <div>
                            <h1 className="text-xl font-semibold text-gray-900">MindWell Companion</h1>
                            <div className="flex items-center gap-1.5">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                                </span>
                                <p className="text-xs text-gray-500 font-medium">Online & Listening</p>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6 bg-gray-50/50">
                    {messages.map((msg, index) => (
                        <div
                            key={index}
                            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                            <div className={`flex max-w-[85%] md:max-w-[70%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'} items-end gap-3`}>
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 shadow-sm ${msg.role === 'user' ? 'bg-calm-green text-white' : 'bg-white text-calm-blue border border-gray-100'
                                    }`}>
                                    {msg.role === 'user' ? <User size={14} /> : <Bot size={16} />}
                                </div>

                                <div className={`px-5 py-3.5 rounded-2xl shadow-sm text-[15px] leading-relaxed ${msg.role === 'user'
                                    ? 'bg-calm-green text-white rounded-br-none'
                                    : 'bg-white text-gray-700 rounded-bl-none border border-gray-100'
                                    }`}>
                                    {msg.text}
                                </div>
                            </div>
                        </div>
                    ))}

                    {isLoading && (
                        <div className="flex justify-start">
                            <div className="flex items-end gap-3">
                                <div className="w-8 h-8 rounded-full bg-white text-calm-blue border border-gray-100 flex items-center justify-center shadow-sm">
                                    <Bot size={16} />
                                </div>
                                <div className="bg-white px-5 py-4 rounded-2xl rounded-bl-none border border-gray-100 shadow-sm">
                                    <div className="flex space-x-1.5">
                                        <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                                        <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                                        <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input Area */}
                <div className="p-4 md:p-6 bg-white border-t border-gray-100">
                    <div className="max-w-4xl mx-auto flex items-center gap-3">
                        <VoiceChat
                            onInput={(text) => {
                                setInput(text);
                                setTimeout(() => {
                                    const fakeEvent = { preventDefault: () => { } };
                                    handleSend(fakeEvent, text);
                                }, 500);
                            }}
                            isProcessing={isLoading}
                            responseToSpeak={latestResponse}
                        />

                        <form
                            onSubmit={(e) => handleSend(e)}
                            className="flex-1 relative flex items-center"
                        >
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Type a message..."
                                className="w-full pl-5 pr-12 py-3.5 rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-calm-green/20 focus:border-calm-green transition-all bg-gray-50 focus:bg-white text-gray-900 placeholder:text-gray-400"
                            />
                            <button
                                type="submit"
                                disabled={!input.trim() || isLoading}
                                className="absolute right-2 p-2 bg-calm-green text-white rounded-xl hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm"
                            >
                                <Send size={18} />
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
