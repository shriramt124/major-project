'use client';

import { useState, useEffect } from 'react';
import { api } from '@/utils/api';
import { Play, Pause, Music, Moon, Sun, Wind } from 'lucide-react';
import Link from 'next/link';

export default function MeditationLibrary() {
    const [meditations, setMeditations] = useState([]);
    const [activeCategory, setActiveCategory] = useState('All');
    const [currentTrack, setCurrentTrack] = useState(null);
    const [isPlaying, setIsPlaying] = useState(false);

    useEffect(() => {
        const fetchMeditations = async () => {
            try {
                const token = localStorage.getItem('token');
                if (!token) return;

                const url = activeCategory === 'All'
                    ? '/meditations'
                    : `/meditations?category=${activeCategory}`;

                const data = await api.get(url, token);
                setMeditations(data);
            } catch (error) {
                console.error('Error fetching meditations:', error);
            }
        };

        fetchMeditations();
    }, [activeCategory]);

    const categories = ['All', 'Sleep', 'Anxiety', 'Focus', 'Relaxation', 'Sounds'];

    const handlePlay = (track) => {
        if (currentTrack?._id === track._id) {
            setIsPlaying(!isPlaying);
        } else {
            setCurrentTrack(track);
            setIsPlaying(true);
        }
    };

    return (
        <div className="min-h-screen bg-background p-8 pb-24">
            <header className="mb-8">
                <h1 className="text-3xl font-light text-foreground mb-2">Meditation Library</h1>
                <p className="text-gray-500">Find your center with guided sessions.</p>
                <Link href="/dashboard" className="text-calm-green hover:underline mt-2 inline-block">
                    &larr; Back to Dashboard
                </Link>
            </header>

            {/* Category Tabs */}
            <div className="flex gap-4 mb-8 overflow-x-auto pb-2">
                {categories.map(cat => (
                    <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`px-6 py-2 rounded-full whitespace-nowrap transition-all ${activeCategory === cat
                            ? 'bg-calm-green text-white shadow-md'
                            : 'bg-white text-gray-600 hover:bg-gray-50'
                            }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {meditations.map((track) => (
                    <div key={track._id} className="bg-white p-4 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow group">
                        <div className="relative h-48 rounded-2xl overflow-hidden mb-4 bg-gray-100">
                            <img
                                src={track.imageUrl}
                                alt={track.title}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <button
                                onClick={() => handlePlay(track)}
                                className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/30 transition-colors"
                            >
                                <div className="w-12 h-12 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-calm-green shadow-lg transform group-hover:scale-110 transition-all">
                                    {currentTrack?._id === track._id && isPlaying ? (
                                        <Pause size={20} fill="currentColor" />
                                    ) : (
                                        <Play size={20} fill="currentColor" className="ml-1" />
                                    )}
                                </div>
                            </button>
                            <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-black/40 backdrop-blur-md text-white text-xs font-medium">
                                {track.duration}
                            </div>
                        </div>
                        <h3 className="text-lg font-medium text-gray-800 mb-1">{track.title}</h3>
                        <p className="text-sm text-gray-500 line-clamp-2">{track.description}</p>
                    </div>
                ))}
            </div>

            {/* Global Audio Player */}
            {currentTrack && (
                <div className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-lg border-t border-gray-200 p-4 shadow-lg z-50">
                    <div className="max-w-4xl mx-auto flex items-center gap-4">
                        <img
                            src={currentTrack.imageUrl}
                            alt={currentTrack.title}
                            className="w-12 h-12 rounded-lg object-cover"
                        />
                        <div className="flex-1">
                            <h4 className="font-medium text-gray-800">{currentTrack.title}</h4>
                            <p className="text-xs text-calm-green">{currentTrack.category}</p>
                        </div>
                        <audio
                            src={currentTrack.audioUrl}
                            autoPlay={isPlaying}
                            controls
                            className="w-full max-w-md"
                            onPlay={() => setIsPlaying(true)}
                            onPause={() => setIsPlaying(false)}
                        />
                    </div>
                </div>
            )}
        </div>
    );
}
