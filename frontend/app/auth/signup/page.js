'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { api } from '@/utils/api';
import { Leaf, ArrowRight, Heart } from 'lucide-react';

export default function Signup() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        emergencyContact: '',
    });
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            router.push('/chat');
        }
    }, [router]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);
        try {
            const data = await api.post('/auth/signup', formData);
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data));
            router.push('/chat');
        } catch (err) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen w-full bg-white">
            {/* Left Side - Image */}
            <div className="hidden lg:flex w-1/2 relative overflow-hidden">
                <Image
                    src="/auth-bg-premium.png"
                    alt="Serene Nature"
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-[20s]"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                <div className="absolute bottom-16 left-16 text-white z-10 max-w-md">
                    <div className="flex items-center gap-2 mb-4 opacity-90">
                        <Leaf size={24} className="text-calm-green" />
                        <span className="text-lg font-medium tracking-wide">MindWell AI</span>
                    </div>
                    <h2 className="text-5xl font-light leading-tight mb-4">Begin your journey to peace.</h2>
                    <p className="text-lg text-gray-200 font-light">Join thousands of others finding balance in their daily lives.</p>
                </div>
            </div>

            {/* Right Side - Form */}
            <div className="flex-1 flex flex-col justify-center items-center p-8 lg:p-16 bg-white">
                <div className="w-full max-w-sm space-y-8">
                    <div className="text-center lg:text-left">
                        <h1 className="text-4xl font-semibold text-gray-900 tracking-tight">Create account</h1>
                        <p className="mt-3 text-gray-500">
                            Start your free trial today. No credit card required.
                        </p>
                    </div>

                    {error && (
                        <div className="bg-red-50 border-l-4 border-red-500 text-red-700 p-4 rounded-r-md text-sm animate-pulse">
                            {error}
                        </div>
                    )}

                    <form className="space-y-5" onSubmit={handleSubmit}>
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                                Full Name
                            </label>
                            <input
                                id="name"
                                name="name"
                                type="text"
                                required
                                className="block w-full rounded-xl border-gray-200 bg-gray-50 px-4 py-3.5 text-gray-900 focus:border-calm-green focus:bg-white focus:ring-calm-green transition-all duration-200 sm:text-sm"
                                placeholder="John Doe"
                                value={formData.name}
                                onChange={handleChange}
                            />
                        </div>

                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                                Email address
                            </label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                autoComplete="email"
                                required
                                className="block w-full rounded-xl border-gray-200 bg-gray-50 px-4 py-3.5 text-gray-900 focus:border-calm-green focus:bg-white focus:ring-calm-green transition-all duration-200 sm:text-sm"
                                placeholder="name@example.com"
                                value={formData.email}
                                onChange={handleChange}
                            />
                        </div>

                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                                Password
                            </label>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                autoComplete="new-password"
                                required
                                className="block w-full rounded-xl border-gray-200 bg-gray-50 px-4 py-3.5 text-gray-900 focus:border-calm-green focus:bg-white focus:ring-calm-green transition-all duration-200 sm:text-sm"
                                placeholder="••••••••"
                                value={formData.password}
                                onChange={handleChange}
                            />
                        </div>

                        <div>
                            <label htmlFor="emergencyContact" className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-2">
                                Emergency Contact <Heart size={12} className="text-red-400" />
                            </label>
                            <input
                                id="emergencyContact"
                                name="emergencyContact"
                                type="email"
                                required
                                className="block w-full rounded-xl border-gray-200 bg-gray-50 px-4 py-3.5 text-gray-900 focus:border-calm-green focus:bg-white focus:ring-calm-green transition-all duration-200 sm:text-sm"
                                placeholder="contact@example.com"
                                value={formData.emergencyContact}
                                onChange={handleChange}
                            />
                            <p className="mt-2 text-xs text-gray-400">
                                We&apos;ll only contact this person if our AI detects you are in severe distress.
                            </p>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="group relative flex w-full items-center justify-center gap-2 rounded-xl bg-gray-900 px-4 py-3.5 text-sm font-semibold text-white hover:bg-calm-green focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-calm-green transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-70 disabled:cursor-not-allowed mt-6"
                        >
                            {isLoading ? 'Creating account...' : 'Create account'}
                            {!isLoading && <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />}
                        </button>
                    </form>

                    <p className="text-center text-sm text-gray-500">
                        Already have an account?{' '}
                        <Link href="/auth/login" className="font-semibold text-gray-900 hover:text-calm-green transition-colors">
                            Sign in
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
