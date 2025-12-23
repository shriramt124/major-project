'use client';

import { useState } from 'react';
import { X, Smile, Frown, Meh, CloudRain, Sun } from 'lucide-react';
import { api } from '@/utils/api';

const moods = [
    { name: 'Happy', icon: Smile, color: 'text-yellow-500' },
    { name: 'Calm', icon: Sun, color: 'text-calm-green' },
    { name: 'Neutral', icon: Meh, color: 'text-gray-400' },
    { name: 'Sad', icon: CloudRain, color: 'text-blue-400' },
    { name: 'Anxious', icon: Frown, color: 'text-red-400' },
];

export default function MoodCheckIn({ onClose, onComplete }) {
    const [selectedMood, setSelectedMood] = useState('');
    const [stressLevel, setStressLevel] = useState(5);
    const [note, setNote] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!selectedMood) return;

        setIsSubmitting(true);
        try {
            const token = localStorage.getItem('token');
            await api.post('/mood', { mood: selectedMood, stressLevel, note }, token);
            onComplete();
        } catch (error) {
            console.error('Error logging mood:', error);
            setIsSubmitting(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-3xl p-8 w-full max-w-md shadow-2xl relative animate-in fade-in zoom-in duration-300">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
                >
                    <X size={24} />
                </button>

                <h2 className="text-2xl font-light text-center mb-6 text-foreground">
                    How are you feeling?
                </h2>

                <form onSubmit={handleSubmit} className="space-y-8">
                    {/* Mood Selection */}
                    <div className="grid grid-cols-5 gap-2">
                        {moods.map((m) => (
                            <button
                                key={m.name}
                                type="button"
                                onClick={() => setSelectedMood(m.name)}
                                className={`flex flex-col items-center gap-2 p-2 rounded-xl transition-all ${selectedMood === m.name
                                        ? 'bg-calm-green/10 scale-110'
                                        : 'hover:bg-gray-50'
                                    }`}
                            >
                                <m.icon
                                    size={32}
                                    className={`${m.color} ${selectedMood === m.name ? 'stroke-2' : 'stroke-1'
                                        }`}
                                />
                                <span className="text-xs text-gray-500">{m.name}</span>
                            </button>
                        ))}
                    </div>

                    {/* Stress Level Slider */}
                    <div className="space-y-2">
                        <div className="flex justify-between text-sm text-gray-500">
                            <span>Low Stress</span>
                            <span>High Stress</span>
                        </div>
                        <input
                            type="range"
                            min="1"
                            max="10"
                            value={stressLevel}
                            onChange={(e) => setStressLevel(parseInt(e.target.value))}
                            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-calm-green"
                        />
                        <div className="text-center text-calm-green font-medium">
                            Level: {stressLevel}
                        </div>
                    </div>

                    {/* Note */}
                    <textarea
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        placeholder="Anything you want to add? (Optional)"
                        className="w-full p-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-calm-green/50 resize-none h-24 text-sm"
                    />

                    <button
                        type="submit"
                        disabled={!selectedMood || isSubmitting}
                        className="w-full py-3 rounded-full bg-calm-green text-white font-medium hover:bg-opacity-90 disabled:opacity-50 transition-all shadow-md"
                    >
                        {isSubmitting ? 'Logging...' : 'Log Mood'}
                    </button>
                </form>
            </div>
        </div>
    );
}
