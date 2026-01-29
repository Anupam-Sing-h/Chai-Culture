"use client"

import dynamic from "next/dynamic"
import Image from "next/image"
import EmailSignup from "@/components/email-signup"
import SocialIcons from "@/components/social-icons"
import Countdown from "@/components/countdown"
import DecorativeBorder from "@/components/decorative-border"

const ChaiScene = dynamic(() => import("@/components/chai-scene"), {
  ssr: false,
  loading: () => <div className="fixed inset-0 -z-10 bg-[#1a0f0a]" />,
})

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-b from-chai-brown-dark via-chai-brown to-chai-brown-dark">
      {/* 3D Background Scene */}
      <ChaiScene />

      {/* Overlay gradient for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-chai-brown-dark/80 via-transparent to-chai-brown-dark/90 pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 py-12">
        {/* Logo */}
        <div className="animate-fade-in-down">
          <Image
            src="/images/screenshot-202026-01-29-20233712.png"
            alt="Chai Culture Logo - Royal chai cup with crown and traditional Indian flourishes"
            width={200}
            height={200}
            className="w-40 h-40 sm:w-52 sm:h-52 object-contain drop-shadow-2xl"
            priority
          />
        </div>

        {/* Brand Name */}
        <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-chai-cream tracking-wide animate-fade-in text-balance text-center">
          Chai Culture
        </h1>

        {/* Tagline */}
        <p className="mt-3 text-xl sm:text-2xl text-chai-gold font-serif italic animate-fade-in">
          Brew the Royal Tradition
        </p>

        {/* Decorative Element */}
        <DecorativeBorder className="mt-6 animate-fade-in opacity-80" />

        {/* Description */}
        <p className="mt-8 max-w-lg text-center text-chai-cream-dark leading-relaxed animate-fade-in-up text-pretty">
          Experience the opulence of royal Indian households in every sip. Our premium instant chai 
          tea premix brings centuries of tradition to your cup — crafted with the finest spices 
          and an unwavering commitment to authenticity.
        </p>

        {/* Launching Soon Badge */}
        <div className="mt-10 animate-fade-in-up">
          <span className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-chai-gold/10 border border-chai-gold/30 text-chai-gold font-medium tracking-wider uppercase text-sm">
            <span className="w-2 h-2 rounded-full bg-chai-gold animate-pulse" />
            Launching Soon
          </span>
        </div>

        {/* Countdown Timer */}
        <div className="mt-8 animate-fade-in-up">
          <Countdown />
        </div>

        {/* Email Signup */}
        <div className="mt-10 w-full flex justify-center animate-fade-in-up">
          <EmailSignup />
        </div>

        {/* Divider */}
        <DecorativeBorder className="mt-12 rotate-180 opacity-60" />

        {/* Social Icons */}
        <div className="mt-8 animate-fade-in-up">
          <p className="text-chai-cream-dark text-sm mb-4 text-center">Follow our journey</p>
          <SocialIcons />
        </div>

        {/* Footer */}
        <footer className="mt-12 text-center text-chai-cream-dark/60 text-sm">
          <p>&copy; {new Date().getFullYear()} Chai Culture. All rights reserved.</p>
        </footer>
      </div>
    </main>
  )
}
