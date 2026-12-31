"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
    motion,
    useScroll,
    useTransform,
    type Variants,
} from "framer-motion";
import { ArrowRight, Pause, Play, Star, Volume2, VolumeX } from "lucide-react";
import { useUiStore } from "@/store/useUiStore";
import { cn } from "@/lib/cn";

const easeCurve = [0.22, 1, 0.36, 1] as const;

interface HeroSectionProps {
    videoSrc?: string;
    posterSrc?: string;
    eyebrow?: string;
    headlineLine1?: string;
    headlineLine2?: string;
    body?: string;
}

const containerVariants: Variants = {
    hidden: {},
    show: {
        transition: {
            staggerChildren: 0.09,
            delayChildren: 0.05,
        },
    },
};

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 18 },
    show: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: easeCurve },
    },
};

export function HeroSection({
    videoSrc = "/images/logo/private-chef-dinner-party-loop.mp4",
    posterSrc = "/images/logo/private-chef-serving-dinner-party-at-home.jpg",
    eyebrow = "Private dining in Charleston & the Lowcountry",
    headlineLine1 = "Your table.",
    headlineLine2 = "A remarkable evening.",
    body = "Your private chef plans a menu around your guests, cooks it in your kitchen or venue and serves every course at the table. You host; we take care of the rest, down to the last dish.",
}: HeroSectionProps) {
    const videoRef = useRef<HTMLVideoElement>(null);
    const sectionRef = useRef<HTMLElement>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isMuted, setIsMuted] = useState(true);
    const [videoError, setVideoError] = useState(false);

    const setBookingDrawerOpen = useUiStore((s) => s.setBookingDrawerOpen);

    // Subtle parallax on video column
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start start", "end start"],
    });
    const videoY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);
    const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.04]);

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
        <section
            ref={sectionRef}
            className="relative w-full overflow-hidden border-b border-border bg-[#f3f6f4] text-[#17211b] transition-colors duration-300 dark:border-white/10 dark:bg-[#141816] dark:text-[#f2f5f3]"
        >
            {/* === Animated Ambient Glow === */}
            <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.2, ease: easeCurve }}
                style={{
                    background:
                        "radial-gradient(60% 80% at 20% 30%, rgba(45,106,79,0.12) 0%, transparent 60%), radial-gradient(50% 60% at 80% 70%, rgba(124,196,155,0.14) 0%, transparent 60%)",
                }}
            >
                <motion.div
                    className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#2d6a4f]/10 blur-3xl dark:bg-[#7cc49b]/10"
                    animate={{ x: [0, 24, 0], y: [0, -18, 0] }}
                    transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div
                    className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-[#7cc49b]/10 blur-3xl dark:bg-[#2d6a4f]/15"
                    animate={{ x: [0, -20, 0], y: [0, 16, 0] }}
                    transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
                />
            </motion.div>

            {/* === Animated Grid Background === */}
            <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.04] dark:opacity-[0.07]"
                style={{
                    backgroundImage:
                        "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
                    backgroundSize: "56px 56px",
                }}
                animate={{
                    backgroundPosition: ["0px 0px", "56px 56px"],
                }}
                transition={{
                    duration: 24,
                    repeat: Infinity,
                    ease: "linear",
                }}
            />

            {/* Grid shimmer sweep */}
            <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-30 dark:opacity-20"
                style={{
                    background:
                        "linear-gradient(110deg, transparent 30%, rgba(124,196,155,0.12) 45%, transparent 60%)",
                    backgroundSize: "200% 100%",
                }}
                animate={{ backgroundPosition: ["-120% 0%", "220% 0%"] }}
                transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            />

            <div className="relative grid min-h-[620px] grid-cols-1 lg:min-h-[680px] lg:grid-cols-12">
                {/* Left Editorial Column */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="show"
                    className="order-2 flex flex-col justify-center px-6 py-14 sm:px-10 lg:order-1 lg:col-span-6 lg:px-14 lg:py-0 xl:px-20"
                >
                    <div className="mx-auto w-full max-w-[540px]">
                        {/* Eyebrow pill */}
                        <motion.div
                            variants={itemVariants}
                            className="inline-flex items-center gap-2.5 rounded-full border border-[#2d6a4f]/20 bg-white/60 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#2d6a4f] backdrop-blur-sm dark:border-[#7cc49b]/25 dark:bg-white/5 dark:text-[#7cc49b]"
                        >
                            <span className="relative flex h-1.5 w-1.5">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2d6a4f] opacity-60 dark:bg-[#7cc49b]" />
                                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#2d6a4f] dark:bg-[#7cc49b]" />
                            </span>
                            {eyebrow}
                        </motion.div>

                        {/* Headline */}
                        <motion.h1
                            variants={itemVariants}
                            className="mt-6 font-sans text-[2.1rem] font-semibold leading-[1.04] tracking-[-0.02em] sm:text-5xl xl:text-[4.6rem]"
                        >
                            <span className="block">{headlineLine1}</span>
                            <motion.span
                                className="mt-1 block bg-gradient-to-r from-[#2d6a4f] via-[#3a8662] to-[#7cc49b] bg-[length:200%_auto] bg-clip-text text-transparent"
                                animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                                transition={{
                                    duration: 8,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                            >
                                {headlineLine2}
                            </motion.span>
                        </motion.h1>

                        {/* Body copy */}
                        <motion.p
                            variants={itemVariants}
                            className="mt-6 max-w-[480px] text-[15px] leading-[1.7] text-[#4b5b52] sm:text-base dark:text-[#b4beb8]"
                        >
                            {body}
                        </motion.p>

                        {/* CTA row */}
                        <motion.div
                            variants={itemVariants}
                            className="mt-9 flex flex-wrap items-center gap-4"
                        >
                            <motion.button
                                type="button"
                                whileHover={{ y: -2 }}
                                whileTap={{ scale: 0.97 }}
                                onClick={() => setBookingDrawerOpen(true)}
                                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-[#244a3a] px-7 py-3.5 text-sm font-medium text-white shadow-[0_8px_24px_-8px_rgba(36,74,58,0.7)] transition hover:bg-[#1b382c] dark:bg-[#2a5442] dark:hover:bg-[#356953]"
                            >
                                <span className="relative z-10">Plan Your Dinner</span>
                                <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                                <motion.span
                                    aria-hidden="true"
                                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                                    initial={{ x: "-120%" }}
                                    whileHover={{ x: "120%" }}
                                    transition={{ duration: 0.7, ease: "easeInOut" }}
                                />
                            </motion.button>

                            <Link
                                href="/menus"
                                className="group inline-flex items-center gap-2 rounded-full border border-[#17211b]/12 px-5 py-3.5 text-sm font-medium text-[#1e2d24] transition hover:border-[#2d6a4f]/40 hover:bg-white/60 hover:text-[#2d6a4f] dark:border-white/15 dark:text-[#e2e8e4] dark:hover:border-[#7cc49b]/40 dark:hover:bg-white/5 dark:hover:text-[#7cc49b]"
                            >
                                <span>Explore Sample Menus</span>
                                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                            </Link>
                        </motion.div>

                        {/* Trust row */}
                        <motion.div
                            variants={itemVariants}
                            className="mt-12 flex flex-wrap items-center gap-x-3 gap-y-2 pt-6 text-xs text-[#54645b] dark:border-white/10 dark:text-[#98a49d]"
                        >
                            <div
                                className="flex items-center gap-0.5 text-[#2d6a4f] dark:text-[#7cc49b]"
                                aria-label="5 out of 5 stars"
                            >
                                {Array.from({ length: 5 }).map((_, i) => (
                                    <motion.span
                                        key={i}
                                        initial={{ opacity: 0, scale: 0.6 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{
                                            duration: 0.35,
                                            delay: 0.7 + i * 0.06,
                                            ease: easeCurve,
                                        }}
                                    >
                                        <Star className="h-3.5 w-3.5 fill-current" />
                                    </motion.span>
                                ))}
                            </div>
                            <span className="font-semibold text-[#1e2d24] dark:text-[#dce3de]">
                                4.9 from 380 hosts
                            </span>
                            <span aria-hidden="true" className="text-[#17211b]/20 dark:text-white/20">
                                /
                            </span>
                            <span>Seasonal Lowcountry menus</span>
                        </motion.div>
                    </div>
                </motion.div>

                {/* Right Background Video Column */}
                <motion.div
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.9, ease: easeCurve }}
                    className="relative order-1 min-h-[340px] overflow-hidden lg:order-2 lg:col-span-6 lg:min-h-full"
                >
                    {/* Video with subtle parallax + slow zoom */}
                    <motion.video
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
                        style={{ y: videoY, scale: videoScale }}
                        className="h-full w-full object-cover"
                    >
                        <source src={videoSrc} type="video/mp4" />
                    </motion.video>

                    {/* === Layered Overlays for cinematic depth === */}
                    {/* 1. Bottom vignette */}
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent"
                    />
                    {/* 2. Left-to-right fade blending into editorial column */}
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#f3f6f4]/40 via-transparent to-transparent dark:from-[#141816]/50"
                    />
                    {/* 3. Top subtle dark */}
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-transparent"
                    />
                    {/* 4. Animated grain / scan shimmer */}
                    <motion.div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-overlay"
                        style={{
                            backgroundImage:
                                "repeating-linear-gradient(0deg, rgba(255,255,255,0.6) 0px, rgba(255,255,255,0.6) 1px, transparent 1px, transparent 3px)",
                        }}
                        animate={{ backgroundPositionY: ["0px", "6px"] }}
                        transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                    />
                    {/* 5. Soft corner glow */}
                    <motion.div
                        aria-hidden="true"
                        className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-[#7cc49b]/20 blur-3xl"
                        animate={{ opacity: [0.5, 0.9, 0.5], scale: [1, 1.08, 1] }}
                        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                    />

                    {/* Floating Caption Card with gentle float */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4, ease: easeCurve }}
                        className="absolute bottom-5 left-5 max-w-xs sm:bottom-7 sm:left-7"
                    >
                        <motion.div
                            animate={{ y: [0, -5, 0] }}
                            transition={{
                                duration: 5,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                            className="rounded-2xl border border-white/25 bg-white/85 px-4 py-3.5 text-[#18221c] shadow-[0_20px_50px_-20px_rgba(0,0,0,0.55)] backdrop-blur-md dark:border-white/15 dark:bg-[#141816]/80 dark:text-[#f0f4f1]"
                        >
                            <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#2d6a4f] dark:text-[#7cc49b]">
                                <motion.span
                                    className="h-1 w-1 rounded-full bg-current"
                                    animate={{ opacity: [0.4, 1, 0.4] }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                />
                                Last Saturday
                            </p>
                            <p className="mt-1 font-serif text-lg font-medium leading-snug">
                                Seven courses for twelve
                            </p>
                            <p className="mt-0.5 text-xs text-[#54645b] dark:text-[#a6b2ab]">
                                An anniversary dinner at home in Mount Pleasant
                            </p>
                        </motion.div>
                    </motion.div>

                    {/* Video Playback Controls */}
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.55, ease: easeCurve }}
                        className="absolute bottom-5 right-5 flex items-center gap-2 sm:bottom-7 sm:right-7"
                    >
                        {videoError && (
                            <span className="rounded-full bg-black/70 px-3 py-1 text-[11px] text-amber-200 backdrop-blur-sm">
                                Video unavailable — showing poster
                            </span>
                        )}

                        {/* Play/Pause with pulsing ring when paused */}
                        <motion.button
                            type="button"
                            onClick={togglePlay}
                            aria-label={isPlaying ? "Pause hero video" : "Play hero video"}
                            whileHover={{ scale: 1.08 }}
                            whileTap={{ scale: 0.94 }}
                            className={cn(
                                "relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/45 text-white backdrop-blur-md transition hover:bg-black/70"
                            )}
                        >
                            {!isPlaying && !videoError && (
                                <motion.span
                                    aria-hidden="true"
                                    className="absolute inset-0 rounded-full border border-white/40"
                                    animate={{ scale: [1, 1.45], opacity: [0.6, 0] }}
                                    transition={{
                                        duration: 1.8,
                                        repeat: Infinity,
                                        ease: "easeOut",
                                    }}
                                />
                            )}
                            {isPlaying ? (
                                <Pause className="h-3.5 w-3.5" />
                            ) : (
                                <Play className="h-3.5 w-3.5" />
                            )}
                        </motion.button>

                        <motion.button
                            type="button"
                            onClick={toggleMute}
                            aria-label={isMuted ? "Unmute hero video" : "Mute hero video"}
                            whileHover={{ scale: 1.08 }}
                            whileTap={{ scale: 0.94 }}
                            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/45 text-white backdrop-blur-md transition hover:bg-black/70"
                        >
                            {isMuted ? (
                                <VolumeX className="h-3.5 w-3.5" />
                            ) : (
                                <Volume2 className="h-3.5 w-3.5" />
                            )}
                        </motion.button>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}