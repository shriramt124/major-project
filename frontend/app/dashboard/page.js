'use client';

import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { api } from '@/utils/api';
import MoodCheckIn from '@/components/MoodCheckIn';
import { Plus, LayoutDashboard, MessageCircle, Music } from 'lucide-react';
import Link from 'next/link';

export default function Dashboard() {
    const [moodData, setMoodData] = useState([]);
    const [showCheckIn, setShowCheckIn] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchMoods = async () => {
            try {
                const token = localStorage.getItem('token');
                if (!token) return;
                const data = await api.get('/mood', token);

                // Transform data for charts
                // Assuming data is sorted by date desc, reverse for chart
                const chartData = data.reverse().map(log => ({
                    date: new Date(log.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
                    stress: log.stressLevel,
                    mood: log.mood,
                }));
                setMoodData(chartData);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching moods:', error);
                setLoading(false);
            }
        };

        fetchMoods();
    }, []);

    return (
        <div className="min-h-screen bg-background p-8">
            <header className="flex justify-between items-center mb-12">
                <div>
                    <h1 className="text-3xl font-light text-foreground">Your Wellness Dashboard</h1>
                    <p className="text-gray-500 mt-1">Track your journey to inner peace.</p>
                </div>
                <div className="flex gap-4">
                    <Link href="/meditation" className="p-3 rounded-full bg-white shadow-sm text-gray-500 hover:text-calm-green transition-colors" title="Meditation Library">
                        <Music size={24} />
                    </Link>
                    <Link href="/chat" className="p-3 rounded-full bg-white shadow-sm text-gray-500 hover:text-calm-green transition-colors">
                        <MessageCircle size={24} />
                    </Link>
                    <button
                        onClick={() => setShowCheckIn(true)}
                        className="flex items-center gap-2 px-6 py-3 rounded-full bg-calm-green text-white hover:bg-opacity-90 transition-all shadow-md"
                    >
                        <Plus size={20} />
                        <span>Check In</span>
                    </button>
                </div>
            </header>

            {loading ? (
                <div className="text-center text-gray-500">Loading your insights...</div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Stress Trend Chart */}
                    <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                        <h3 className="text-xl font-light mb-6 text-gray-700">Stress Levels Over Time</h3>
                        <div className="h-64 w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={moodData}>
                                    <defs>
                                        <linearGradient id="colorStress" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#8FA79A" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#8FA79A" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                                    <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} domain={[0, 10]} />
                                    <Tooltip
                                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                    />
                                    <Area type="monotone" dataKey="stress" stroke="#8FA79A" strokeWidth={3} fillOpacity={1} fill="url(#colorStress)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Recent Moods List (Placeholder for now, could be a pie chart) */}
                    <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                        <h3 className="text-xl font-light mb-6 text-gray-700">Recent Moods</h3>
                        <div className="space-y-4">
                            {moodData.slice().reverse().slice(0, 5).map((log, i) => (
                                <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-gray-50">
                                    <div className="flex items-center gap-3">
                                        <div className="w-2 h-10 rounded-full bg-calm-blue" />
                                        <div>
                                            <div className="font-medium text-gray-700">{log.mood}</div>
                                            <div className="text-xs text-gray-400">{log.date}</div>
                                        </div>
                                    </div>
                                    <div className="text-sm font-medium text-calm-green">
                                        Stress: {log.stress}/10
                                    </div>
                                </div>
                            ))}
                            {moodData.length === 0 && (
                                <div className="text-center text-gray-400 py-8">
                                    No mood logs yet. Start by checking in!
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {showCheckIn && (
                <MoodCheckIn
                    onClose={() => setShowCheckIn(false)}
                    onComplete={() => {
                        setShowCheckIn(false);
                        // Re-fetch moods
                        const fetchMoods = async () => {
                            try {
                                const token = localStorage.getItem('token');
                                if (!token) return;
                                const data = await api.get('/mood', token);
                                const chartData = data.reverse().map(log => ({
                                    date: new Date(log.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
                                    stress: log.stressLevel,
                                    mood: log.mood,
                                }));
                                setMoodData(chartData);
                            } catch (e) {
                                console.error(e);
                            }
                        };
                        fetchMoods();
                    }}
                />
            )}
        </div>
    );
}
