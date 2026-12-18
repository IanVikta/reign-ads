import { useRef, useState, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Link } from 'react-router-dom'

const BRAND_BLUE = '#0220aa'
const BRAND_GOLD = '#ffd22a'

// The site loader covers the page for ~2.5s, so entrance animations start just before it lifts
const BASE = 2.3
const EASE = [0.22, 1, 0.36, 1]

const Counter = ({ end, suffix = '', duration = 2, delay = 0 }) => {
    const [count, setCount] = useState(0)
    useEffect(() => {
        let timer
        const startTimer = setTimeout(() => {
            let start = 0
            const increment = end / (duration * 60)
            timer = setInterval(() => {
                start += increment
                if (start >= end) { setCount(end); clearInterval(timer) }
                else setCount(Math.floor(start))
            }, 1000 / 60)
        }, delay * 1000)
        return () => { clearTimeout(startTimer); clearInterval(timer) }
    }, [end, duration, delay])
    return <span>{count}{suffix}</span>
}

// Single headline line revealed from behind a mask
const Line = ({ children, delay }) => (
    <span className="block overflow-hidden pb-1">
        <motion.span
            className="block"
            initial={{ y: '105%' }}
            animate={{ y: 0 }}
            transition={{ duration: 0.9, delay, ease: EASE }}
        >
            {children}
        </motion.span>
    </span>
)

const Hero3D = () => {
    const heroRef = useRef(null)
    const videoRef = useRef(null)
    const [playing, setPlaying] = useState(true)
    const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
    const y = useTransform(scrollYProgress, [0, 1], ['0%', '12%'])
    const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

    useEffect(() => {
        videoRef.current?.play().catch(() => setPlaying(false))
    }, [])

    const togglePlay = () => {
        const v = videoRef.current
        if (!v) return
        if (v.paused) { v.play(); setPlaying(true) }
        else { v.pause(); setPlaying(false) }
    }

    return (
        <section ref={heroRef} className="relative w-full bg-white overflow-hidden">
            {/* Gold top accent bar */}
            <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background: BRAND_GOLD }} />

            <motion.div
                style={{ y, opacity, paddingTop: 'clamp(110px, 14vh, 150px)' }}
                className="relative z-10 pb-16 lg:pb-24"
            >
                <div className="container mx-auto max-w-7xl px-6">
                    <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">

                        {/* ── Text column ─────────────────────────── */}
                        <div className="lg:col-span-5 order-2 lg:order-1 text-center lg:text-left">
                            {/* Eyebrow */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.6, delay: BASE }}
                                className="flex items-center justify-center lg:justify-start gap-3 mb-6"
                            >
                                <span className="h-px w-8 inline-block" style={{ background: BRAND_GOLD }} />
                                <p className="text-[11px] font-bold uppercase tracking-[0.3em]" style={{ color: BRAND_BLUE }}>
                                    East Africa's Premier Agency · Since 2015
                                </p>
                            </motion.div>

                            {/* Headline */}
                            <h1
                                className="font-black text-[#DFB233] leading-[1.05] tracking-tight mb-6"
                                style={{ fontSize: 'clamp(2.2rem, 4.4vw, 3.6rem)' }}
                            >
                                <Line delay={BASE + 0.1}>Out of Home Advertising</Line>
                                <Line delay={BASE + 0.22}>
                                    that <span style={{ color: BRAND_BLUE }}>Takes Your</span>
                                </Line>
                                <Line delay={BASE + 0.34}>
                                    <span style={{ color: BRAND_BLUE }}>Brand Places</span>
                                </Line>
                            </h1>

                            {/* Sub */}
                            <motion.p
                                initial={{ opacity: 0, y: 16 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.7, delay: BASE + 0.55, ease: EASE }}
                                className="text-gray-600 max-w-md mx-auto lg:mx-0 mb-9 leading-relaxed text-base"
                            >
                                Strategic billboard placements, LED screens, and large-format printing
                                that elevate your brand across Uganda — every single day.
                            </motion.p>

                            {/* CTAs */}
                            <motion.div
                                initial={{ opacity: 0, y: 16 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.7, delay: BASE + 0.7, ease: EASE }}
                                className="flex flex-row gap-3 justify-center lg:justify-start items-center"
                            >
                                <Link to="/contact">
                                    <button
                                        className="px-4 sm:px-7 py-3.5 text-xs font-extrabold uppercase tracking-widest text-white transition-colors duration-200"
                                        style={{ background: BRAND_BLUE }}
                                        onMouseEnter={e => { e.currentTarget.style.background = BRAND_GOLD; e.currentTarget.style.color = BRAND_BLUE }}
                                        onMouseLeave={e => { e.currentTarget.style.background = BRAND_BLUE; e.currentTarget.style.color = '#fff' }}
                                    >
                                        <span className="hidden sm:inline">Request Advertising Space</span>
                                        <span className="sm:hidden">Request Space</span>
                                    </button>
                                </Link>
                                <Link to="/portfolio">
                                    <button
                                        className="px-4 sm:px-7 py-3.5 text-xs font-extrabold uppercase tracking-widest border-2 transition-colors duration-200"
                                        style={{ borderColor: BRAND_BLUE, color: BRAND_BLUE }}
                                        onMouseEnter={e => { e.currentTarget.style.background = BRAND_BLUE; e.currentTarget.style.color = '#fff' }}
                                        onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = BRAND_BLUE }}
                                    >
                                        <span className="hidden sm:inline">View Our Locations</span>
                                        <span className="sm:hidden">View Locations</span>
                                    </button>
                                </Link>
                            </motion.div>

                            {/* Stats */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.7, delay: BASE + 0.9 }}
                                className="mt-12 pt-6 border-t border-gray-200 grid grid-cols-3 divide-x divide-gray-200 max-w-md mx-auto lg:mx-0"
                            >
                                {[
                                    { number: 70, suffix: '+', label: 'Locations' },
                                    { number: 20, suffix: '+', label: 'Clients' },
                                    { number: 10, suffix: 'M+', label: 'Impressions' },
                                ].map((stat, i) => (
                                    <div key={stat.label} className={`text-center lg:text-left ${i === 0 ? 'lg:pr-6' : 'lg:px-6'} px-2`}>
                                        <div className="text-2xl md:text-3xl font-black text-gray-900 leading-none">
                                            <Counter end={stat.number} suffix={stat.suffix} delay={BASE + 0.9} />
                                        </div>
                                        <div className="text-[11px] text-gray-500 uppercase tracking-[0.15em] mt-2">{stat.label}</div>
                                    </div>
                                ))}
                            </motion.div>
                        </div>

                        {/* ── Video column ────────────────────────── */}
                        <motion.figure
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1, delay: BASE - 0.1, ease: EASE }}
                            className="lg:col-span-7 order-1 lg:order-2 m-0"
                        >
                            <div className="relative aspect-[4/3] lg:aspect-[16/11] overflow-hidden bg-gray-100">
                                <motion.video
                                    ref={videoRef}
                                    className="absolute inset-0 w-full h-full object-cover"
                                    initial={{ scale: 1.08 }}
                                    animate={{ scale: 1 }}
                                    transition={{ duration: 1.6, delay: BASE - 0.1, ease: EASE }}
                                    autoPlay
                                    muted
                                    loop
                                    playsInline
                                    preload="metadata"
                                >
                                    <source src="/videos/hero-background.mp4" type="video/mp4" />
                                    <source src="/videos/hero-background.webm" type="video/webm" />
                                </motion.video>

                                {/* Play / pause control */}
                                <button
                                    onClick={togglePlay}
                                    aria-label={playing ? 'Pause video' : 'Play video'}
                                    className="absolute bottom-0 right-0 w-11 h-11 flex items-center justify-center bg-white text-gray-900 transition-colors duration-200 hover:bg-[#ffd22a]"
                                >
                                    {playing ? (
                                        <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor"><rect x="2" y="1" width="3" height="10" /><rect x="7" y="1" width="3" height="10" /></svg>
                                    ) : (
                                        <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor"><path d="M2.5 1v10l8-5z" /></svg>
                                    )}
                                </button>
                            </div>

                            {/* Gold rule + caption */}
                            <div className="h-[3px]" style={{ background: BRAND_GOLD }} />
                            <figcaption className="flex items-center justify-between pt-3 text-xs">
                                <span className="font-semibold text-gray-900 uppercase tracking-[0.15em]">Our Work in Action</span>
                                <span className="text-gray-400 uppercase tracking-[0.15em]">Since 2015</span>
                            </figcaption>
                        </motion.figure>
                    </div>
                </div>
            </motion.div>

            {/* Bottom blue rule */}
            <div className="absolute bottom-0 left-0 right-0 h-[3px]" style={{ background: BRAND_BLUE }} />
        </section>
    )
}

export default Hero3D
