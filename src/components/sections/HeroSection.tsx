"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Pause, Play, Star, Volume2, VolumeX } from "lucide-react";
import { useUiStore } from "@/store/useUiStore";
import { cn } from "@/lib/cn";

const easeCurve = [0.22, 1, 0.36, 1] as const;

interface HeroSectionProps {
    videoSrc?: string;
    posterSrc?: string;
}

export function HeroSection({
    videoSrc = "/images/logo/private-chef-dinner-party-loop.mp4",
    posterSrc = "/images/logo/private-chef-serving-dinner-party-at-home.jpg",
}: HeroSectionProps) {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isMuted, setIsMuted] = useState(true);
    const [videoError, setVideoError] = useState(false);

    const setBookingDrawerOpen = useUiStore((s) => s.setBookingDrawerOpen);

    useEffect(() => {
        const el = videoRef.current;
        if (!el) return;

        setVideoError(false);
        el.muted = true;
        setIsMuted(true);
        el.load();

        const playPromise = el.play();
        if (playPromise !== undefined) {
            playPromise
                .then(() => setIsPlaying(true))
                .catch(() => setIsPlaying(false));
        }
    }, [videoSrc]);

    const togglePlay = () => {
        const el = videoRef.current;
        if (!el) return;
        if (el.paused) {
            el.play()
                .then(() => {
                    setIsPlaying(true);
                    setVideoError(false);
                })
                .catch(() => setVideoError(true));
        } else {
            el.pause();
            setIsPlaying(false);
        }
    };

    const toggleMute = () => {
        const el = videoRef.current;
        if (!el) return;
        el.muted = !el.muted;
        setIsMuted(el.muted);
    };

    return (
        <section className="relative w-full overflow-hidden border-b border-border bg-[#eef2ef] text-[#17211b] transition-colors duration-300 dark:border-white/10 dark:bg-[#191d1b] dark:text-[#f2f5f3]">
            <div className="grid min-h-[540px] grid-cols-1 lg:min-h-[640px] lg:grid-cols-12">
                {/* Left Editorial Column */}
                <div className="flex flex-col justify-center px-6 py-14 sm:px-10 lg:col-span-6 lg:px-14 xl:px-20">
                    <div className="mx-auto w-full max-w-xl">
                        <motion.div
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.45, ease: easeCurve }}
                            className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5c6d63] dark:text-[#8f9b94]"
                        >
                            <span className="h-px w-6 bg-[#5c6d63]/60 dark:bg-[#8f9b94]/60" />
                            <span>Private dining in Charleston &amp; the Lowcountry</span>
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 18 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.55, delay: 0.08, ease: easeCurve }}
                            className="mt-5 font-sans text-4xl font-semibold leading-[1.06] tracking-tight sm:text-5xl xl:text-[3.5rem]"
                        >
                            <span className="block">Your table.</span>
                            <span className="mt-1 block text-[#2d6a4f] dark:text-[#7cc49b]">
                                A remarkable evening.
                            </span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.55, delay: 0.16, ease: easeCurve }}
                            className="mt-6 max-w-lg text-sm leading-relaxed text-[#4b5b52] sm:text-base dark:text-[#b4beb8]"
                        >
                            Your private chef plans a menu around your guests, cooks it in
                            your kitchen or venue and serves every course at the table. You
                            host; we take care of the rest, down to the last dish.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.55, delay: 0.24, ease: easeCurve }}
                            className="mt-8 flex flex-wrap items-center gap-5"
                        >
                            <motion.button
                                type="button"
                                whileHover={{ y: -1 }}
                                whileTap={{ scale: 0.97 }}
                                onClick={() => setBookingDrawerOpen(true)}
                                className="group inline-flex items-center gap-2 rounded-full bg-[#244a3a] px-6 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-[#1b382c] dark:bg-[#2a5442] dark:hover:bg-[#356953]"
                            >
                                <span>Plan Your Dinner</span>
                                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                            </motion.button>

                            <Link
                                href="/menus"
                                className="group inline-flex items-center gap-2 text-sm font-medium text-[#1e2d24] transition hover:text-[#2d6a4f] dark:text-[#e2e8e4] dark:hover:text-[#7cc49b]"
                            >
                                <span>Explore Sample Menus</span>
                                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                            </Link>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.6, delay: 0.34, ease: easeCurve }}
                            className="mt-10 flex flex-wrap items-center gap-3 border-t border-[#17211b]/10 pt-5 text-xs text-[#54645b] dark:border-white/10 dark:text-[#98a49d]"
                        >
                            <div
                                className="flex items-center gap-0.5 text-[#2d6a4f] dark:text-[#7cc49b]"
                                aria-label="5 out of 5 stars"
                            >
                                {Array.from({ length: 5 }).map((_, i) => (
                                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                                ))}
                            </div>
                            <span className="font-medium text-[#1e2d24] dark:text-[#dce3de]">
                                4.9 from 380 hosts
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>Seasonal Lowcountry menus</span>
                        </motion.div>
                    </div>
                </div>

                {/* Right Background Video Column */}
                <motion.div
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, ease: easeCurve }}
                    className="relative min-h-[360px] lg:col-span-6 lg:min-h-full"
                >
                    <video
                        key={videoSrc}
                        ref={videoRef}
                        autoPlay
                        loop
                        muted
                        playsInline
                        preload="auto"
                        poster={posterSrc}
                        onPlaying={() => {
                            setIsPlaying(true);
                            setVideoError(false);
                        }}
                        onPause={() => setIsPlaying(false)}
                        onError={() => setVideoError(true)}
                        className="h-full w-full object-cover"
                    >
                        <source src={videoSrc} type="video/mp4" />
                    </video>

                    {/* Subtle depth gradient for legibility */}
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent"
                    />

                    {/* Floating Caption Card ("Last Saturday") */}
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.35, ease: easeCurve }}
                        className="absolute bottom-5 left-5 max-w-xs rounded-xl border border-black/10 bg-[#f7f9f7]/95 px-4 py-3 text-[#18221c] shadow-lg backdrop-blur-sm dark:border-white/15 dark:bg-[#141816]/90 dark:text-[#f0f4f1] sm:bottom-6 sm:left-6"
                    >
                        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#5c6d63] dark:text-[#8fa096]">
                            Last Saturday
                        </p>
                        <p className="mt-0.5 font-serif text-lg font-medium leading-snug">
                            Seven courses for twelve
                        </p>
                        <p className="mt-0.5 text-xs text-[#54645b] dark:text-[#a6b2ab]">
                            An anniversary dinner at home in Mount Pleasant
                        </p>
                    </motion.div>

                    {/* Video Playback Controls */}
                    <div className="absolute bottom-5 right-5 flex items-center gap-2 sm:bottom-6 sm:right-6">
                        {videoError && (
                            <span className="rounded-full bg-black/70 px-3 py-1 text-[11px] text-amber-200 backdrop-blur-xs">
                                Video unavailable — showing poster
                            </span>
                        )}
                        <button
                            type="button"
                            onClick={togglePlay}
                            aria-label={isPlaying ? "Pause hero video" : "Play hero video"}
                            className={cn(
                                "inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white backdrop-blur-xs transition hover:bg-black/70"
                            )}
                        >
                            {isPlaying ? (
                                <Pause className="h-3.5 w-3.5" />
                            ) : (
                                <Play className="h-3.5 w-3.5" />
                            )}
                        </button>
                        <button
                            type="button"
                            onClick={toggleMute}
                            aria-label={isMuted ? "Unmute hero video" : "Mute hero video"}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white backdrop-blur-xs transition hover:bg-black/70"
                        >
                            {isMuted ? (
                                <VolumeX className="h-3.5 w-3.5" />
                            ) : (
                                <Volume2 className="h-3.5 w-3.5" />
                            )}
                        </button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}