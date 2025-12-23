'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
    Home,
    MessageCircle,
    Music,
    BookOpen,
    Wind,
    Smile,
    Frown,
    Meh,
    CloudRain,
    Sun,
    LogOut,

    Settings,
    LayoutDashboard
} from 'lucide-react';

const ChatSidebar = ({ user, onLogout, onTriggerBreathing, onNewChat }) => {
    const [activeMood, setActiveMood] = useState(null);
    const [timeOfDay, setTimeOfDay] = useState('');

    useEffect(() => {
        const hour = new Date().getHours();
        if (hour < 12) setTimeOfDay('Good morning');
        else if (hour < 18) setTimeOfDay('Good afternoon');
        else setTimeOfDay('Good evening');
    }, []);

    const moods = [
        { icon: <Sun size={20} />, label: 'Great', color: 'bg-yellow-100 text-yellow-600' },
        { icon: <Smile size={20} />, label: 'Good', color: 'bg-green-100 text-green-600' },
        { icon: <Meh size={20} />, label: 'Okay', color: 'bg-blue-100 text-blue-600' },
        { icon: <Frown size={20} />, label: 'Low', color: 'bg-orange-100 text-orange-600' },
        { icon: <CloudRain size={20} />, label: 'Bad', color: 'bg-gray-100 text-gray-600' },
    ];

    return (
        <div className="w-full h-full flex flex-col bg-white border-r border-gray-100">
            {/* User Profile Section */}
            <div className="p-6 border-b border-gray-50">
                <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-full bg-calm-green/10 flex items-center justify-center text-calm-green font-semibold text-xl">
                        {user?.name?.[0] || 'U'}
                    </div>
                    <div>
                        <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">{timeOfDay}</p>
                        <h3 className="text-lg font-semibold text-gray-900">{user?.name || 'Friend'}</h3>
                    </div>
                </div>

                {/* Mood Check-in */}
                <div className="mt-6">
                    <p className="text-sm text-gray-500 mb-3">How are you feeling?</p>
                    <div className="flex justify-between gap-2">
                        {moods.map((mood, index) => (
                            <button
                                key={index}
                                onClick={() => setActiveMood(mood.label)}
                                className={`p-2 rounded-xl transition-all ${activeMood === mood.label
                                    ? mood.color + ' ring-2 ring-offset-1 ring-gray-200 scale-110'
                                    : 'hover:bg-gray-50 text-gray-400'
                                    }`}
                                title={mood.label}
                            >
                                {mood.icon}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Navigation & Quick Actions */}
            <div className="flex-1 overflow-y-auto p-4 space-y-6">

                {/* Main Nav */}
                <div className="space-y-1">
                    <p className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Menu</p>
                    <Link href="/dashboard" className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-600 hover:bg-gray-50 transition-colors">
                        <LayoutDashboard size={20} />
                        <span>Wellness Dashboard</span>
                    </Link>
                    <Link href="/chat" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-calm-green/10 text-calm-green font-medium">
                        <MessageCircle size={20} />
                        <span>Chat Companion</span>
                    </Link>
                    <button
                        onClick={onNewChat}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-600 hover:bg-gray-50 transition-colors text-left"
                    >
                        <MessageCircle size={20} />
                        <span>New Chat</span>
                    </button>
                    <Link href="/meditation" className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-600 hover:bg-gray-50 transition-colors">
                        <Music size={20} />
                        <span>Meditation Library</span>
                    </Link>
                    <Link href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-600 hover:bg-gray-50 transition-colors">
                        <BookOpen size={20} />
                        <span>Journal (Coming Soon)</span>
                    </Link>
                </div>

                {/* Quick Tools */}
                <div className="space-y-1">
                    <p className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Quick Tools</p>
                    <button
                        onClick={onTriggerBreathing}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-600 hover:bg-blue-50 hover:text-blue-600 transition-colors text-left"
                    >
                        <Wind size={20} />
                        <span>Take a Breath</span>
                    </button>
                </div>
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-gray-50">
                <button
                    onClick={onLogout}
                    className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-red-500 hover:bg-red-50 transition-colors"
                >
                    <LogOut size={20} />
                    <span>Sign Out</span>
                </button>
            </div>
        </div>
    );
};

export default ChatSidebar;
