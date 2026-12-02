import { useEffect, useRef, useState } from "react";
import { useSmoothScroll } from "@/components/SmoothScroll";
import CircularGallery from "@/components/CircularGallery";
import { data as projects, getProjectSummary } from "@/data/projects";
import { skybg } from "@/assets";
import { whatsapp } from "@/constant";

const pad = (n) => String(n).padStart(2, "0");

/* CircularGallery parses colours on a canvas, so it needs a literal value (--color-light). */
const LABEL_COLOR = "#f7f2e9";
const LABEL_FONT = '300 30px "SF UI Display", -apple-system, "Helvetica Neue", Arial, sans-serif';
const ITEMS = projects.map((p) => ({ image: p.image, text: p.title }));

function Carousel({ onUnsupported }) {
    const gallery = useRef(null);
    const [active, setActive] = useState(0);
    const [open, setOpen] = useState(false);
    const p = projects[active];
    const { built } = getProjectSummary(p);

    // Arrow keys anywhere on the page; the gallery handles (and prevents) them itself when focused.
    useEffect(() => {
        const onKey = (e) => {
            if (e.defaultPrevented) return;
            if (["ArrowRight", "ArrowDown", "PageDown"].includes(e.key)) {
                e.preventDefault();
                gallery.current?.next();
            }
            if (["ArrowLeft", "ArrowUp", "PageUp"].includes(e.key)) {
                e.preventDefault();
                gallery.current?.prev();
            }
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, []);

    return (
        <div className="relative h-svh overflow-hidden">
            <div className="absolute inset-x-0 top-[14vh] bottom-[clamp(8rem,22vh,12rem)]">
                <CircularGallery
                    ref={gallery}
                    items={ITEMS}
                    textColor={LABEL_COLOR}
                    font={LABEL_FONT}
                    itemAspect={16 / 9}
                    itemSize={0.95}
                    gap={0.16}
                    bend={2}
                    borderRadius={0.025}
                    wave={0.6}
                    shadow={0.3}
                    scrollEase={0.06}
                    onActiveChange={setActive}
                    onOpenChange={setOpen}
                    onUnsupported={onUnsupported}
                    aria-label="Projects"
                />
            </div>
            {/* The intro and the open card's details share one spot and swap when a card opens or closes */}
            <div className="absolute bottom-5 left-5 grid max-w-1/2 font-text text-xs text-light">
                <div
                    aria-hidden={open}
                    className={`col-start-1 row-start-1 self-end text-justify transition-[opacity,translate] duration-500 ${open ? "pointer-events-none invisible translate-y-2 opacity-0" : ""}`}
                >
                    <p>
                        these are some of the projects I've worked on. Click a card to see more details, or use the arrow keys to navigate through them.
                    </p>
                    also, if you have a project in mind, feel free{" "}
                    <a href={whatsapp} target="_blank" rel="noreferrer" className="underline hover:opacity-75">
                        to reach out!
                    </a>
                </div>
                <div
                    aria-live="polite"
                    aria-hidden={!open}
                    className={`col-start-1 row-start-1 flex flex-col items-start gap-3 self-end transition-[opacity,translate] duration-500 ${open ? "" : "pointer-events-none invisible translate-y-2 opacity-0"}`}
                >
                    <p>
                        <span className="tabular-nums opacity-60">({pad(active + 1)})</span> {p.title}
                    </p>
                    <p className="leading-relaxed opacity-80">{built}</p>
                    <a href={p.link} target="_blank" rel="noreferrer" className="py-2.5 text-light underline hover:opacity-75">
                        Visit Site ↗
                    </a>
                </div>
            </div>
            <div className="absolute right-5 bottom-5 flex items-center gap-2 font-text text-xs text-light">
                <span className="mr-2 tabular-nums opacity-60">
                    {pad(active + 1)} / {pad(projects.length)}
                </span>
                <button type="button" onClick={() => gallery.current?.prev()} className="grid size-9 cursor-pointer place-items-center text-light hover:opacity-80" aria-label="Previous project">
                    ←
                </button>
                <button type="button" onClick={() => gallery.current?.next()} className="grid size-9 cursor-pointer place-items-center text-light hover:opacity-80" aria-label="Next project">
                    →
                </button>
            </div>
        </div>
    );
}

/* Fallback when the browser can't run the WebGL gallery. */
function List() {
    return (
        <ol className="px-5 pt-[17vh] pb-40 text-light">
            {projects.map((p, i) => {
                const { built } = getProjectSummary(p);
                return (
                    <li key={p.id} id={p.id} className="grid grid-cols-12 items-start gap-y-4 border-t border-light/30 py-8">
                        <span className="col-span-2 font-display text-4xl md:col-span-3">{i + 1}</span>
                        <div className="col-span-10 md:col-span-4">
                            <h2 className="font-display text-4xl">{p.title}</h2>
                            <p className="mt-4 max-w-md font-text text-xs leading-relaxed">{built}</p>
                            <a href={p.link} target="_blank" rel="noreferrer" className="mt-4 inline-block font-text text-xs underline underline-offset-4">
                                Visit Site ↗
                            </a>
                        </div>
                        <img
                            src={p.image}
                            alt={`${p.title} homepage`}
                            width="1920"
                            height="1080"
                            loading="lazy"
                            decoding="async"
                            className="col-span-12 aspect-video w-full bg-dark object-cover md:col-span-5"
                        />
                    </li>
                );
            })}
            <li className="border-t border-light/30 pt-10 font-text text-xs">
                Have a project in mind?{" "}
                <a className="underline underline-offset-4" href={whatsapp} target="_blank" rel="noreferrer">
                    Tell me what you need →
                </a>
            </li>
        </ol>
    );
}

const Home = () => {
    const { lock, unlock } = useSmoothScroll();
    const [webgl, setWebgl] = useState(true);

    // The carousel is a single locked screen; the fallback list scrolls normally.
    useEffect(() => {
        if (!webgl) return;
        window.scrollTo(0, 0);
        lock();
        return unlock;
    }, [webgl, lock, unlock]);

    return (
        <main
            id="main"
            style={{ backgroundImage: `url(${skybg})` }}
            className={`relative bg-dark bg-cover bg-fixed bg-bottom-right md:bg-bottom ${webgl ? "h-svh overflow-hidden" : "min-h-svh"}`}
        >
            <h1 className="sr-only">Projects</h1>
            {webgl ? <Carousel onUnsupported={() => setWebgl(false)} /> : <List />}
        </main>
    );
};

export default Home;
