import { useEffect, useRef } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Footer } from '@/components'
import { caseStudies, findCaseStudy } from '@/data/caseStudies'
import { data as projects, KIND_LABEL } from '@/data/projects'
import { blackmotion, blackstudio, blackstudioPortfolio, thesavanna } from '@/assets'
import { gsap, useGSAP, MOTION_OK, revealOnScroll } from '@/lib/motion'
import { track } from '@/lib/analytics'
import { whatsapp } from '@/constant'
import NotFound from './NotFound'

// Screenshots per project: the first is the hero, the rest sit after "What I built"
const IMAGES = {
    thesavanna: [{ src: thesavanna, alt: 'The Savanna homepage' }],
    blackstudio: [{ src: blackstudio, alt: 'Blackstudio homepage' }, { src: blackstudioPortfolio, alt: 'Blackstudio portfolio section' }],
    blackmotion: [{ src: blackmotion, alt: 'Blackmotion homepage' }],
}

const ROW = 'grid grid-cols-1 gap-4 border-t border-current/15 py-8 md:grid-cols-12'
const BODY = 'font-text text-sm leading-relaxed md:text-base'

const Label = ({ children }) => (
    <p className='flex items-center gap-2 font-text text-xs md:col-span-4'>
        <span aria-hidden='true' className='size-1.5 rounded-full bg-accent' />
        {children}
    </p>
)

const CaseStudy = () => {
    const { slug } = useParams()
    const study = findCaseStudy(slug)
    const scope = useRef(null)

    useEffect(() => {
        if (study) track('case_study_view', { case_study: study.slug })
    }, [study])

    useGSAP(() => {
        if (!study) return
        const mm = gsap.matchMedia()
        mm.add(MOTION_OK, () => revealOnScroll(scope.current))
    }, { scope, dependencies: [slug] })

    if (!study) return <NotFound />

    const project = projects.find((p) => p.id === study.project)
    const [hero, ...more] = IMAGES[study.project] ?? []
    const next = caseStudies[(caseStudies.indexOf(study) + 1) % caseStudies.length]

    return (
        <>
            <main ref={scope} key={slug} className='relative z-10 bg-light px-5 pt-28 pb-32 text-dark md:px-10 md:pt-32 md:pb-48'>
                <header className='grid grid-cols-1 gap-8 md:grid-cols-12'>
                    <p className='font-text text-xs text-dark/60 md:col-span-12'>
                        Case study · {KIND_LABEL[project.kind]}
                    </p>
                    <h1 className='font-display text-6xl leading-none tracking-tight md:col-span-7 md:text-8xl'>{study.title}</h1>
                    <div className='flex flex-col items-start gap-5 md:col-span-4 md:col-start-9 md:self-end'>
                        <p className={BODY}>{study.summary}</p>
                        <a href={study.link} target='_blank' rel='noreferrer' data-track='visit_site' data-project={project.id} className='font-text text-sm underline underline-offset-4 hover:opacity-75'>
                            Visit Site ↗
                        </a>
                    </div>
                </header>

                {hero && (
                    <img src={hero.src} alt={hero.alt} width='1920' height='1080' className='mt-16 aspect-video w-full object-cover md:mt-24' />
                )}

                <section className='mt-16 md:mt-24'>
                    <div data-reveal className={ROW}>
                        <Label>Problem</Label>
                        <p className={`${BODY} md:col-span-7 md:col-start-6`}>{study.problem}</p>
                    </div>
                    <div data-reveal className={ROW}>
                        <Label>My role</Label>
                        <p className={`${BODY} md:col-span-7 md:col-start-6`}>{study.role}</p>
                    </div>
                    <div data-reveal className={ROW}>
                        <Label>What I built</Label>
                        <ul className={`${BODY} flex list-disc flex-col gap-2 pl-5 marker:text-dark/40 md:col-span-7 md:col-start-6`}>
                            {study.built.map((item) => <li key={item}>{item}</li>)}
                        </ul>
                    </div>
                </section>

                {/* Extra screenshots sit in the text column, capped to about a screen (some are full-page captures) */}
                {more.map(({ src, alt }) => (
                    <div key={src} className='mt-8 grid grid-cols-1 md:mt-12 md:grid-cols-12'>
                        <img src={src} alt={alt} loading='lazy' className='max-h-[85svh] w-full object-cover object-top md:col-span-7 md:col-start-6' />
                    </div>
                ))}

                <nav aria-label='More' className='mt-24 grid grid-cols-1 gap-8 border-t border-current/15 pt-10 font-text text-sm md:grid-cols-12'>
                    <Link to={`/work/${next.slug}`} className='group md:col-span-6'>
                        <span className='block text-xs text-dark/60'>Next case study</span>
                        <span className='font-display text-4xl leading-tight group-hover:opacity-75 md:text-5xl'>{next.title} →</span>
                    </Link>
                    <div className='flex flex-col items-start gap-3 md:col-span-4 md:col-start-9'>
                        <a href={whatsapp} target='_blank' rel='noreferrer' data-track-location='case_study' className='underline underline-offset-4 hover:opacity-75'>
                            Planning something similar? Message me on WhatsApp →
                        </a>
                        <Link to='/' className='underline underline-offset-4 hover:opacity-75'>All projects</Link>
                    </div>
                </nav>
            </main>
            <Footer />
        </>
    )
}

export default CaseStudy
