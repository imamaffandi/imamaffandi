import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Footer } from '@/components'
import { gsap, useGSAP, MOTION_OK, revealOnScroll } from '@/lib/motion'
import { portraitRed } from '@/assets'
import { about } from '@/constant'
import { caseStudies } from '@/data/caseStudies'
import { data as projects, KIND_LABEL } from '@/data/projects'

const { statements, profile, services, process, journey, heroShots } = about

// Case studies as cards: copy from data/caseStudies.js, image and label from the matching project
const WORK = caseStudies.map((study) => {
    const project = projects.find((p) => p.id === study.project)
    return { ...study, image: project.image, label: KIND_LABEL[project.kind] }
})

// Layout only: where each floating image sits and how deep it reads (higher speed = closer)
const HERO_SLOTS = [
    { className: 'top-[16%] left-[5%] w-[12vw] aspect-4/3', speed: 0.6 },
    { className: 'top-[22%] right-[6%] w-[10vw] aspect-4/5', speed: 1.2 },
    { className: 'bottom-[14%] left-[14%] w-[8vw] aspect-square', speed: 1 },
    { className: 'bottom-[18%] right-[16%] w-[11vw] aspect-4/3', speed: 0.4 },
]

const STATEMENT = 'font-display text-[clamp(1.75rem,3.4vw,3.25rem)] uppercase leading-[1.05] tracking-tight'
const BODY = 'font-text text-sm leading-relaxed'
const ROW = 'grid grid-cols-12 gap-4 border-t border-current/15 py-5'
const SECTION = 'grid grid-cols-1 gap-8 px-5 pb-24 md:grid-cols-12 md:px-10 md:pb-32'

const pad = (index) => String(index + 1).padStart(2, '0')

// Fisher–Yates, so every visit gets a fresh arrangement
const shuffle = (list) => {
    const copy = [...list]
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
            ;[copy[i], copy[j]] = [copy[j], copy[i]]
    }
    return copy
}

const Label = ({ children, className = '' }) => (
    <p className={`flex items-center gap-2 font-text text-xs ${className}`}>
        <span aria-hidden='true' className='size-1.5 rounded-full bg-accent' />
        {children}
    </p>
)

// Renders runs as individual words, accented runs in the highlight colour
const Statement = ({ runs, as: Tag = 'p', className = '' }) => (
    <Tag data-scrub className={`${STATEMENT} ${className}`}>
        {runs.flatMap(([text, accent], run) =>
            text.split(/(\s+)/).map((word, index) =>
                /^\s+$/.test(word) || !word
                    ? word
                    : <span key={`${run}-${index}`} data-word className={accent ? 'text-accent' : undefined}>{word}</span>
            )
        )}
    </Tag>
)

// An image that drifts slower or faster than the page; higher speed reads as closer
const Float = ({ src, alt = '', speed, className = '', imageClassName = '' }) => (
    <figure data-speed={speed} className={className}>
        <img src={src} alt={alt} loading='lazy' className={`size-full object-cover ${imageClassName}`} />
    </figure>
)

// A fixed frame whose image slides inside it as the frame crosses the viewport
const Frame = ({ src, alt = '', className = '' }) => (
    <div className={`overflow-hidden ${className}`}>
        <img data-parallax src={src} alt={alt} loading='lazy' className='size-full scale-115 object-cover object-top' />
    </div>
)

const About = () => {
    const scope = useRef(null)
    const [heroPicks] = useState(() => shuffle(heroShots).slice(0, HERO_SLOTS.length))

    useGSAP(() => {
        const mm = gsap.matchMedia()
        mm.add(MOTION_OK, () => {
            gsap.timeline({ defaults: { ease: 'expo.out' } })
                .from('[data-hero-letter]', { yPercent: 105, duration: 1.2, stagger: 0.05 })
                .from('[data-hero-photo]', { clipPath: 'inset(100% 0% 0% 0%)', duration: 1.3, ease: 'expo.inOut' }, 0.2)
                .from('[data-hero-float]', { autoAlpha: 0, scale: 0.7, duration: 1.2, stagger: 0.1 }, 0.6)
                .from('[data-hero-meta]', { autoAlpha: 0, duration: 0.8 }, 0.8)

            // Each statement's words brighten in reading order as it scrolls through
            gsap.utils.toArray('[data-scrub]').forEach((statement) => {
                gsap.fromTo(statement.querySelectorAll('[data-word]'), { opacity: 0.15 }, {
                    opacity: 1,
                    stagger: 0.1,
                    ease: 'none',
                    scrollTrigger: { trigger: statement, start: 'top 85%', end: 'bottom 50%', scrub: true },
                })
            })

            // Floating images move against the scroll by their own depth
            gsap.utils.toArray('[data-speed]').forEach((element) => {
                const distance = () => Number(element.dataset.speed) * 140
                gsap.fromTo(element, { y: distance }, {
                    y: () => -distance(),
                    ease: 'none',
                    scrollTrigger: { trigger: element.parentElement, start: 'top bottom', end: 'bottom top', scrub: true, invalidateOnRefresh: true },
                })
            })

            // Framed images slide within their frame
            gsap.utils.toArray('[data-parallax]').forEach((image) => {
                gsap.fromTo(image, { yPercent: -8 }, {
                    yPercent: 8,
                    ease: 'none',
                    scrollTrigger: { trigger: image.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
                })
            })

            revealOnScroll(scope.current)
        })
    }, { scope })

    return (
        <>
            <main ref={scope} className='relative z-10 w-full overflow-x-clip bg-light text-dark'>
                {/* Hero: shorter than a full screen so the introduction starts right below */}
                <section className='relative flex min-h-[78svh] flex-col items-center justify-center px-5 pt-28 pb-20'>
                    {heroPicks.map(({ src, alt }, index) => (
                        <div key={src} data-hero-float aria-hidden='true' className={`absolute hidden md:block ${HERO_SLOTS[index].className}`}>
                            <Float src={src} alt={alt} speed={HERO_SLOTS[index].speed} className='size-full' imageClassName='object-top' />
                        </div>
                    ))}
                    <h1 aria-label='About' className='relative flex overflow-hidden font-display text-[18vw] uppercase leading-[0.8] tracking-[-0.04em] md:text-[14vw]'>
                        {'About'.split('').map((letter, index) => (
                            <span key={index} data-hero-letter aria-hidden='true' className='block'>{letter}</span>
                        ))}
                    </h1>
                    <img
                        data-hero-photo
                        src={portraitRed}
                        alt='Portrait of Imam Affandi'
                        className='relative mt-[-4vw] aspect-4/5 w-[min(15rem,46vw)] object-cover grayscale'
                    />
                    <div data-hero-meta className='absolute inset-x-5 bottom-5 grid grid-cols-2 gap-2 font-text text-xs md:grid-cols-3'>
                        <span>Creative Developer</span>
                        <span className='hidden text-center md:block'>Life is an experiment, not a fixed destination.</span>
                        <span className='text-right'>Indonesia ©{new Date().getFullYear()}</span>
                    </div>
                </section>

                {/* Who I am and what I do for clients */}
                <section className='grid grid-cols-1 gap-10 px-5 py-24 md:grid-cols-12 md:gap-8 md:px-10 md:py-32'>
                    <Statement runs={statements.intro} as='h2' className='md:col-span-9' />
                    <p data-reveal className={`${BODY} md:col-span-4`}>
                        I'm Imam Affandi, based in Indonesia and the founder of Scaffld, a web studio. I build sites that look distinctive, work well on phones, and make it easy for your customers to get in touch.
                    </p>
                    <dl className='font-text text-sm md:col-span-6 md:col-start-7'>
                        {profile.map(({ term, detail }) => (
                            <div key={term} data-reveal className={ROW}>
                                <dt className='col-span-4 text-dark/50 md:col-span-3'>{term}</dt>
                                <dd className='col-span-8 md:col-span-9'>{detail}</dd>
                            </div>
                        ))}
                    </dl>
                </section>

                {/* Services */}
                <section className={SECTION}>
                    <Label className='md:col-span-3'>Services</Label>
                    <ol className='md:col-span-9 md:col-start-4'>
                        {services.map(({ title, detail }, index) => (
                            <li key={title} data-reveal className={`${ROW} items-baseline`}>
                                <span className='col-span-2 font-text text-xs text-dark/50 md:col-span-1'>{pad(index)}</span>
                                <span className='col-span-10 font-display text-2xl uppercase leading-none tracking-tight md:col-span-5 md:text-3xl'>{title}</span>
                                <span className={`${BODY} col-span-10 col-start-3 md:col-span-6 md:col-start-auto`}>{detail}</span>
                            </li>
                        ))}
                    </ol>
                </section>

                {/* Selected work: the case studies */}
                <section className={SECTION}>
                    <div className='flex items-center justify-between md:col-span-12'>
                        <Label>Selected work</Label>
                        <Link to='/' className='font-text text-xs underline underline-offset-4 hover:opacity-75'>All projects →</Link>
                    </div>
                    <ul className='grid grid-cols-1 gap-10 md:col-span-12 md:grid-cols-3 md:gap-6'>
                        {WORK.map(({ slug, title, image, label, summary }) => (
                            <li key={slug} data-reveal>
                                <Link to={`/work/${slug}`} className='group flex flex-col gap-4'>
                                    <Frame src={image} alt={`${title} website`} className='aspect-16/10 w-full' />
                                    <div className='flex items-baseline justify-between gap-4'>
                                        <span className='font-display text-3xl leading-none group-hover:opacity-75'>{title}</span>
                                        <span className='font-text text-xs text-dark/50'>{label}</span>
                                    </div>
                                    <p className={`${BODY} text-dark/70`}>{summary}</p>
                                    <span className='font-text text-xs underline underline-offset-4'>Read case study →</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </section>

                {/* Process */}
                <section className={SECTION}>
                    <Label className='md:col-span-12'>Process</Label>
                    <ol className='grid grid-cols-1 md:col-span-12 md:grid-cols-5 md:gap-6'>
                        {process.map(({ title, detail }, index) => (
                            <li key={title} data-reveal className='flex flex-col gap-3 border-t border-current/15 py-5'>
                                <span className='font-text text-xs text-dark/50'>{pad(index)}</span>
                                <span className='font-display text-2xl uppercase leading-none tracking-tight'>{title}</span>
                                <span className={BODY}>{detail}</span>
                            </li>
                        ))}
                    </ol>
                </section>

                {/* Journey: the title stays pinned beside the chapters on wide screens */}
                <section className={SECTION}>
                    <div className='flex flex-col gap-8 md:sticky md:top-24 md:col-span-5 md:self-start'>
                        <Label>Journey</Label>
                        <Statement runs={statements.journey} as='h2' />
                    </div>
                    <ol className='md:col-span-6 md:col-start-7'>
                        {journey.map(({ title, text }, index) => (
                            <li key={title} data-reveal className={ROW}>
                                <p className='col-span-12 font-text text-xs text-dark/50 md:col-span-4'>
                                    {pad(index)} — {title}
                                </p>
                                <p className={`${BODY} col-span-12 md:col-span-8`}>{text}</p>
                            </li>
                        ))}
                    </ol>
                </section>
            </main>
            <Footer />
        </>
    )
}

export default About
