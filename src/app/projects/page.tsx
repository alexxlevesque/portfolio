import Link from 'next/link';
import ProjectCard from '@/components/ProjectCard';
import Plate from '@/components/plates/Plate';
import StipplePlate from '@/components/plates/StipplePlate';
import EnsembleFigure from '@/components/plates/EnsembleFigure';
import SwarmFigure from '@/components/plates/SwarmFigure';
import GraphFigure from '@/components/plates/GraphFigure';
import PianoRollFigure from '@/components/plates/PianoRollFigure';

// Artists I produced for, released and unreleased.
const ARTISTS = [
    'Killer Mike', 'Gunna', 'Roddy Ricch', 'Quavo', 'Offset', 'Polo G', 'Peso Pluma', 'Kodak Black', 'Wiz Khalifa',
    'Skepta', 'Swae Lee', 'Trippie Redd', 'A Boogie wit da Hoodie', 'Lil Tjay', 'YoungBoy Never Broke Again',
    'Joyner Lucas', 'JID', "Cam'ron", 'EST Gee', 'Yo Gotti', 'Young Nudy', 'Flo Milli', 'Nardo Wick', 'Project Pat',
    'Duki', 'Santa Fe Klan', 'Pressa', 'TiaCorine', 'NoCap', 'Money Man', 'Lil Gotit', 'BigWalkDog', 'Kankan', '22Gz',
    'Kyle Richh', 'That Mexican OT', 'MC Maneirinho', 'MC Kevin o Chris', 'Aaron May', 'WhyG',
];

const CLIPS = [
    { title: 'ACT UP: Killer Mike, Young Nudy', note: 'Original brass composition, December 29, 2021', src: '/music/killermike.mp3' },
    { title: 'G63: Polo G, Offset', note: 'Original composition, June 22, 2023', src: '/music/polog.mp3' },
    { title: 'One More Summer: NoCap', note: 'Original guitar track, November 23, 2023', src: '/music/nocap.mp3' },
    { title: 'PABLO: EST Gee, Yo Gotti', note: 'Original sample, February 6, 2024', src: '/music/estgee.mp3' },
];

export default function Projects() {
    return (
        <div className="space-y-16">
            <Plate
                kicker="Selected work"
                title="Projects"
                note="Implementing my passions into reality."
            >
                <StipplePlate />
            </Plate>

            <section className="space-y-20">

                <ProjectCard
                    title="Adaptive RL Ensemble Strategy"
                    status="COMPLETED"
                    figure="Fig. II.1"
                    outcome="Adaptive trading strategy that reduces portfolio volatility and improves risk-adjusted returns using an ensemble of reinforcement learning agents."
                    techStack="Python, PyTorch, PPO, A2C, TD3, Git"
                    constraints="Adaptive allocation across varying market regimes, effective diversification to minimize drawdown, rigorous backtesting against SPY benchmark."
                    illustration={<EnsembleFigure />}
                    description={
                        <>
                            <p>
                                Developed at Queen's AI Club (QMIND), this project trains an ensemble of Reinforcement Learning agents (PPO, A2C, TD3) to rebalance a portfolio of 9 ETFs on a daily basis. Each agent learns inside a custom Gymnasium trading environment built on top of Stable-Baselines3, then their decisions are combined into a single adaptive allocation.
                            </p>
                            <p>
                                Rather than trusting a single backtest, I stress-tested the strategy across market regimes and modeled realistic 10 bps transaction costs. The results held up under scrutiny:
                            </p>
                            <ul className="list-disc ml-4 mt-2 space-y-2">
                                <li><strong>Risk-adjusted returns:</strong> an annualized Sharpe ratio of <strong>1.14</strong>, achieved at roughly <strong>half the drawdown</strong> of a passive S&amp;P 500 benchmark.</li>
                                <li><strong>Statistical confidence:</strong> performance validated with 10,000-sample bootstrap confidence intervals, so the edge wasn't just a lucky run.</li>
                                <li><strong>Adaptive diversification:</strong> the ensemble shifts weight across ETFs as conditions change, smoothing volatility instead of riding any single position.</li>
                            </ul>
                            <div className="mt-6 pt-4 border-t border-dotted border-ink/40">
                                <a
                                    href="https://github.com/ary4f/QMINDARES/tree/main"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="plate-link inline-flex items-center gap-2"
                                >
                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.645-.735-3.885-1.395-.135-.345-.72-1.395-1.23-1.68-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                                    </svg>
                                    View Source Code
                                </a>
                            </div>
                        </>
                    }
                />

                <ProjectCard
                    title="Autonomous Multi-Agent Robotic Firefighting"
                    status="COMPLETED"
                    figure="Fig. II.2"
                    outcome="Optimized autonomous robot deployment system for wildfire containment, achieving a 30% reduction in cluster convergence time."
                    techStack="MATLAB, Lloyd's Algorithm, K-Means Clustering, GIS Spatial Analysis Tools"
                    constraints="Real-time dynamic fire hotspot data processing, accurate perimeter modeling, efficient multi-agent coordination."
                    illustration={<SwarmFigure />}
                    description={
                        <>
                            <p className="plate-label text-ink-rose mb-4">
                                Course project for APSC 200: Engineering Design and Practice. Course Grade: A+ | Role: Primary Technical Contributor
                            </p>
                            <p>
                                Driven by an interest in mathematical optimization, I developed a decentralized multi-agent system designed to tackle the unpredictable nature of wildfires. Moving away from rigid, centralized control, I implemented <strong>Lloyd’s Algorithm</strong> (i. e. K-Means Clustering) to allow a fleet of drones to "self-organize" based on real-time environmental data.
                            </p>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
                                <div className="overflow-hidden border border-ink/70">
                                    <img src="/firefighting_1.png" alt="Multi-agent fire containment simulation" className="w-full h-auto" />
                                </div>
                                <div className="overflow-hidden border border-ink/70">
                                    <img src="/firefighting_2.png" alt="Drone agent trajectory plots" className="w-full h-auto" />
                                </div>
                            </div>
                            <p>
                                I built a custom simulation environment in MATLAB where I experimented with:
                            </p>
                            <ul className="list-disc ml-4 mt-2 space-y-2">
                                <li><strong>Dynamic Spatial Partitioning:</strong> Using Voronoi regions to ensure agents automatically distribute themselves to the most critical "hotspots" without human intervention.</li>
                                <li><strong>Sensor Fusion Logic:</strong> Designing an "Observation Set" function that allows agents to weigh environmental density, effectively giving the swarm a collective "vision" of the fire's intensity.</li>
                                <li><strong>Robustness & Scalability:</strong> Engineering the system to be decentralized so that the failure of one drone doesn't compromise the mission, as neighboring agents autonomously re-calculate and compensate for the gap.</li>
                            </ul>
                        </>
                    }
                />

                <ProjectCard
                    title="Second Brain"
                    status="ONGOING"
                    figure="Fig. II.3"
                    outcome="A public knowledge base of ideas from the books I've read, where each idea is its own short note linked to the book it came from and to related ideas in other books."
                    techStack="Obsidian, Markdown, Quartz, GitHub Pages"
                    constraints="Notes short enough to stand on their own, links that hold up across books, and publishing straight from my Obsidian vault."
                    illustration={<GraphFigure />}
                    description={
                        <>
                            <p>
                                I write my reading notes in Obsidian, one idea per note, and publish the vault as a static site with Quartz. Each book page lists its ideas under its backlinks, so a reader can start from a book and follow its ideas into the other books they connect to.
                            </p>
                            <p>
                                It logs 25 books so far, from Dale Carnegie&apos;s <em>How to Win Friends and Influence People</em> (1936) to Michael Lewis&apos;s <em>Blockers</em> (2026), with over 150 idea notes drawn from 16 of them. The range runs from psychology (<em>Blink</em>, <em>Atomic Habits</em>, <em>Ego Is the Enemy</em>) through randomness and risk (<em>The Black Swan</em>, <em>Fooled by Randomness</em>, <em>Naked Statistics</em>) to markets (<em>A Random Walk Down Wall Street</em>, <em>Central Banking 101</em>, Hull&apos;s <em>Options, Futures, and Other Derivatives</em>), plus the whole Harry Potter series. The site has:
                            </p>
                            <ul className="list-disc ml-4 mt-2 space-y-2">
                                <li><strong>Graph view:</strong> a map of every idea and how it connects across books.</li>
                                <li><strong>Library:</strong> every book and idea in one table.</li>
                                <li><strong>Original ideas and definitions:</strong> my own ideas, and a glossary of the terms I&apos;ve coined.</li>
                            </ul>
                            <div className="mt-6 pt-4 border-t border-dotted border-ink/40 flex flex-wrap gap-x-6 gap-y-3">
                                <a
                                    href="https://alexxlevesque.github.io/second-brain/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="plate-link"
                                >
                                    Visit Second Brain ↗
                                </a>
                                <a
                                    href="https://github.com/alexxlevesque/second-brain"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="plate-link inline-flex items-center gap-2"
                                >
                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.645-.735-3.885-1.395-.135-.345-.72-1.395-1.23-1.68-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                                    </svg>
                                    View Source Code
                                </a>
                            </div>
                        </>
                    }
                />

                <ProjectCard
                    title="Music Production"
                    status="COMPLETED"
                    figure="Fig. II.4"
                    labels={['Outcome', 'Business', 'Tools']}
                    outcome="Records for internationally known rappers, released through labels including Columbia, Interscope and EMPIRE: a GRAMMY credit on Killer Mike's MICHAEL (Best Rap Album, 2024), songs with Polo G, Offset, Peso Pluma, Gunna, A Boogie, etc., and 100M+ streams across my discography, all produced during high school."
                    techStack="Six revenue streams: royalties, publishing, beat sales, loop kit sales, paid email subscriptions and graphic design, over $100K CAD in total."
                    constraints="Produced in FL Studio, with piano and guitar for original parts."
                    illustration={<PianoRollFigure />}
                    description={
                        <>
                            <p>
                                I started posting beats on Instagram and YouTube during COVID in 2020. By 2022 I was cold-messaging ten producers, managers and artists every day and emailing my music to over 1,000 people. In 2023 I landed my first songs with major artists, and in 2024 <em>MICHAEL</em>, with my track &quot;ACT UP&quot; on the deluxe edition, won Best Rap Album at the 66th GRAMMY Awards.
                            </p>
                            <p>
                                Most of my placements came from persistence: one key connection only answered after I had emailed him again and again, until the work convinced him. In first year I moved into engineering and finance. I still make music, just not for the industry.
                            </p>

                            <div className="space-y-4 pt-2">
                                <p className="plate-label text-ink/80">Listen</p>
                                {CLIPS.map((clip) => (
                                    <div key={clip.src} className="grid gap-2 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-6">
                                        <div>
                                            <p className="font-medium">{clip.title}</p>
                                            <p className="text-base text-ink/70">{clip.note}</p>
                                        </div>
                                        <audio controls preload="none" src={clip.src} className="w-full sm:w-72" />
                                    </div>
                                ))}
                            </div>

                            <div className="pt-4">
                                <p className="plate-label text-ink-rose mb-3">Artists I&apos;ve produced for</p>
                                <ul className="columns-2 gap-6 text-base leading-relaxed sm:columns-3">
                                    {ARTISTS.map((name) => <li key={name}>{name}</li>)}
                                </ul>
                            </div>
                        </>
                    }
                />

            </section>

            <section className="border-t border-ink/70 pt-6">
                <div className="flex flex-wrap gap-x-6 gap-y-3">
                    <Link href="/" className="plate-link">I. Home →</Link>
                    <Link href="/library" className="plate-link">III. Notes →</Link>
                </div>
            </section>
        </div>
    );
}
