"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

const easeCurve = [0.22, 1, 0.36, 1] as const;

export interface TeamMember {
    id: string;
    name: string;
    role: string;
    image: string;
    bio?: string;
}

export interface TrustedPartner {
    id: string;
    label: string;
    sublabel?: string;
    kind: "magnolia" | "ember" | "tidewater" | "palmetto" | "butler";
}

const DEFAULT_TEAM: TeamMember[] = [
    {
        id: "julien-marchetti",
        name: "Julien Marchetti",
        role: "Executive Chef & Founder",
        image: "/images/team/julien-marchetti-executive-chef.webp",
    },
    {
        id: "theo-ramirez",
        name: "Theo Ramirez",
        role: "Sous Chef",
        image: "/images/team/theo-ramirez-sous-chef.webp",
    },
    {
        id: "sofia-lindqvist",
        name: "Sofia Lindqvist",
        role: "Pastry Chef",
        image: "/images/team/sofia-lindqvist-pastry-chef.webp",
    },
    {
        id: "amara-okafor",
        name: "Amara Okafor",
        role: "Bar Director & Head Mixologist",
        image: "/images/team/amara-okafor-head-mixologist.webp",
    },
];

const DEFAULT_PARTNERS: TrustedPartner[] = [
    { id: "magnolia", label: "MAGNOLIA HALL", kind: "magnolia" },
    { id: "ember", label: "Oak & Ember", kind: "ember" },
    { id: "tidewater", label: "TIDEWATER", sublabel: "OYSTER CO.", kind: "tidewater" },
    { id: "palmetto", label: "palmetto", sublabel: "EVENTS & DINING", kind: "palmetto" },
    { id: "butler", label: "BUTLER", sublabel: "AND SON", kind: "butler" },
];

function PartnerMark({ kind }: { kind: TrustedPartner["kind"] }) {
    switch (kind) {
        case "magnolia":
            return (
                <svg viewBox="0 0 28 20" className="h-4 w-5 fill-none stroke-current" strokeWidth="1.4" aria-hidden="true">
                    <path d="M14 3c2 3.5 2 10 0 14-2-4-2-10.5 0-14Z" />
                    <path d="M13 17c-4-1.5-7.5-5-9-9.5 4 .8 7 3.2 9 9.5Z" />
                    <path d="M15 17c4-1.5 7.5-5 9-9.5-4 .8-7 3.2-9 9.5Z" />
                </svg>
            );
        case "ember":
            return (
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="1.5" aria-hidden="true">
                    <circle cx="12" cy="12" r="9.5" />
                    <path d="M12 7c2 2.4 3.4 4 3.4 6.1a3.4 3.4 0 1 1-6.8 0c0-1.4.6-2.5 1.4-3.5.2 1.2.8 1.7 1.3 1.7.4 0 .7-1.7.7-4.3Z" className="fill-current stroke-none" />
                </svg>
            );
        case "tidewater":
            return (
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="1.4" aria-hidden="true">
                    <path d="M12 21 4 9.5a11 11 0 0 1 16 0L12 21Z" />
                    <path d="M12 21V6.5M12 21l-4-13.5M12 21l4-13.5" />
                </svg>
            );
        case "palmetto":
            return (
                <svg viewBox="0 0 20 24" className="h-4 w-3.5 fill-none stroke-current" strokeWidth="1.4" aria-hidden="true">
                    <path d="M10 21V9M10 9C7 9 4.5 7.5 3.5 5.5M10 9c3 0 5.5-1.5 6.5-3.5M10 9 5.5 3M10 9l4.5-6" />
                </svg>
            );
        case "butler":
        default:
            return null;
    }
}

interface TeamSectionProps {
    members?: TeamMember[];
    partners?: TrustedPartner[];
    watermarkText?: string;
    className?: string;
}

export function TeamSection({
    members = DEFAULT_TEAM,
    partners = DEFAULT_PARTNERS,
    watermarkText = "HALAL CATERING",
    className,
}: TeamSectionProps) {
    return (
        <section
            id="team"
            aria-labelledby="team-heading"
            className={cn(
                "w-full border-b border-[#18221c]/10 bg-[#f6f5f0] py-20 text-[#18221c] transition-colors duration-300 dark:border-white/10 dark:bg-[#131815] dark:text-[#eef3f0] sm:py-24 lg:py-28",
                className
            )}
        >
            <div className="mx-auto max-w-7xl">
                {/* Centered Header */}
                <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: 0.5, ease: easeCurve }}
                    className="mx-auto max-w-2xl text-center"
                >
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#18221c]/10 bg-white px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#4c5e53] dark:border-white/10 dark:bg-[#1b221e] dark:text-[#9cb0a4]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#386641] dark:bg-[#7cc49b]" />
                        Kitchen &amp; Bar Team
                    </span>

                    <h2
                        id="team-heading"
                        className="mt-4 font-sans text-3xl font-semibold tracking-tight text-[#17211b] sm:text-4xl lg:text-[2.75rem] dark:text-white"
                    >
                        Your Chefs &amp;{" "}
                        <span className="font-serif font-semibold">Bartenders</span>
                    </h2>

                    <p className="mt-2.5 text-xs leading-relaxed text-[#5e6d64] sm:text-sm dark:text-[#a6b2ab]">
                        Every menu is cooked with your guests in mind. Our chefs and
                        bartenders trained in restaurants from Charleston to Lyon, and they
                        bring that polish to your table.
                    </p>
                </motion.div>

                {/* 4-Column Portrait Cards */}
                <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {members.map((member, idx) => (
                        <motion.article
                            key={member.id}
                            initial={{ opacity: 0, y: 22 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{
                                duration: 0.55,
                                delay: idx * 0.08,
                                ease: easeCurve,
                            }}
                            className="group relative h-[410px] overflow-hidden rounded-2xl rounded-tl-[2.6rem] border border-black/10 bg-[#232624] shadow-[0_14px_34px_rgba(16,22,19,0.14)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_48px_rgba(16,22,19,0.24)] dark:border-white/10 dark:bg-[#1b211d] dark:shadow-[0_18px_42px_rgba(0,0,0,0.45)]"
                        >
                            {/* Subtle Radial Studio Glow */}
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_55%_42%,rgba(255,255,255,0.08),transparent_68%)]"
                            />

                            {/* Vertical Watermark Behind Portrait */}
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-y-0 left-3 flex w-16 items-center justify-center overflow-hidden select-none sm:left-4"
                            >
                                <span className="-rotate-90 whitespace-nowrap font-sans text-[5.5rem] font-extrabold tracking-[0.06em] text-white/[0.11] transition-transform duration-700 ease-out group-hover:scale-105">
                                    {watermarkText}
                                </span>
                            </div>

                            {/* Portrait */}
                            <Image
                                src={member.image}
                                alt={`${member.name} — ${member.role}`}
                                fill
                                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                                className="relative z-10 object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                            />

                            {/* Bottom Gradient Scrim */}
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-36 bg-gradient-to-t from-[#161917]/95 via-[#161917]/55 to-transparent"
                            />

                            {/* Name & Role */}
                            <div className="relative z-30 flex h-full flex-col justify-end p-5 text-white">
                                <h3 className="font-sans text-lg font-semibold leading-snug tracking-tight text-white">
                                    {member.name}
                                </h3>
                                <p className="mt-0.5 text-[9.5px] font-semibold uppercase tracking-[0.18em] text-white/75">
                                    {member.role}
                                </p>
                            </div>
                        </motion.article>
                    ))}
                </div>

                {/* Trusted By Strip */}
                <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.5, delay: 0.12, ease: easeCurve }}
                    className="mt-12 border-t border-[#18221c]/12 pt-7 dark:border-white/10"
                >
                    <p className="text-center text-[11px] font-medium text-[#4c5c52] dark:text-[#98a89f]">
                        Trusted by 100+ venues and planners
                    </p>

                    <div className="mt-5 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-[#6d7670] dark:text-[#8b9a91]">
                        {partners.map((partner) => (
                            <div
                                key={partner.id}
                                className="flex items-center gap-2 opacity-80 transition-opacity hover:opacity-100"
                            >
                                <PartnerMark kind={partner.kind} />
                                <div className="leading-tight">
                                    <span
                                        className={cn(
                                            "block text-xs tracking-[0.18em]",
                                            partner.kind === "ember" || partner.kind === "palmetto"
                                                ? "font-serif text-sm tracking-normal"
                                                : "font-semibold"
                                        )}
                                    >
                                        {partner.label}
                                    </span>
                                    {partner.sublabel && (
                                        <span className="block text-[8px] font-medium tracking-[0.22em] opacity-75">
                                            {partner.sublabel}
                                        </span>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}