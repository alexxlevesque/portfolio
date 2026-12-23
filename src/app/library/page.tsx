import Link from 'next/link';
import { Analytics } from "@vercel/analytics/next"
import Plate from '@/components/plates/Plate';
import ContourPlate from '@/components/plates/ContourPlate';

export default function Notes() {
    type Section = { name: string; courses: { code: string; title: string; repository: string; label?: string }[] };

    const books: Section = {
        name: 'Books',
        courses: [
            {
                code: 'ELEC 371',
                title: 'Microprocessors: The Course as a Story',
                repository: '/documents/ELEC371_book.pdf',
                label: 'View book',
            },
            {
                code: 'MTHE 281',
                title: 'Real Analysis: The Course as a Story',
                repository: '/documents/MTHE281_book.pdf',
                label: 'View book',
            },
            {
                code: 'MTHE 326',
                title: 'Complex Analysis: The Course as a Story',
                repository: '/documents/MTHE326_book.pdf',
                label: 'View book',
            },
            {
                code: 'MTHE 351',
                title: 'Probability: The Course as a Story',
                repository: '/documents/MTHE351_book.pdf',
                label: 'View book',
            },
        ],
    };

    const terms: Section[] = [
        {
            name: 'Fall 2026',
            courses: [
                {
                    code: 'CMPE 320',
                    title: 'Fundamentals of Software Development',
                    repository: 'https://www.cs.queensu.ca/undergraduate/courses/CISC-320',
                    label: 'View course',
                },
                {
                    code: 'CMPE 365',
                    title: 'Algorithms I',
                    repository: 'https://www.cs.queensu.ca/undergraduate/courses/CISC-365',
                    label: 'View course',
                },
                {
                    code: 'ELEC 371',
                    title: 'Microprocessor Interfacing and Embedded Systems',
                    repository: '/documents/ELEC371_bible.pdf',
                    label: 'View bible',
                },
                {
                    code: 'ENPH 334',
                    title: 'Electronics for Applied Scientists',
                    repository: '/documents/ENPH334_lectures.pdf',
                },
                {
                    code: 'MTHE 326',
                    title: 'Functions of a Complex Variable',
                    repository: '/documents/MTHE326_lectures.pdf',
                },
                {
                    code: 'MTHE 351',
                    title: 'Probability I',
                    repository: '/documents/MTHE351_lectures.pdf',
                },
            ]
        },
        {
            name: 'Winter 2026',
            courses: [
                {
                    code: 'CMPE 212',
                    title: 'Introduction to Computer Science II',
                    repository: '/documents/CMPE212_lectures.pdf',
                },
                {
                    code: 'ELEC 274',
                    title: 'Computer Architecture',
                    repository: '/documents/ELEC274_lectures.pdf',
                },
                {
                    code: 'ENPH 239',
                    title: 'Engineering Electricity and Magnetism',
                    repository: '/documents/ENPH239_lectures.pdf',
                },
                {
                    code: 'MTHE 212',
                    title: 'Linear Algebra',
                    repository: '/documents/MTHE212_lectures.pdf',
                },
                {
                    code: 'MTHE 281',
                    title: 'Introduction to Real Analysis',
                    repository: '/documents/MTHE281_lectures.pdf',
                },
                {
                    code: 'PHIL 266',
                    title: 'Probability and Inductive Logic',
                    repository: '/documents/PHIL266_lectures.pdf',
                },
            ]
        },
        {
            name: 'Fall 2025',
            courses: [
                {
                    code: 'APSC 221',
                    title: 'Economics and Business Practice for Engineers',
                    repository: '/documents/APSC221_lectures.pdf',
                },
                {
                    code: 'ELEC 271',
                    title: 'Digital Systems',
                    repository: '/documents/ELEC271_lectures.pdf',
                },
                {
                    code: 'ELEC 278',
                    title: 'Fundamentals of Information Structures',
                    repository: '/documents/ELEC278_lectures.pdf',
                },
                {
                    code: 'MTHE 217',
                    title: 'Algebraic Structures with Applications',
                    repository: '/documents/MTHE217_lectures.pdf',
                },
                {
                    code: 'MTHE 237',
                    title: 'Differential Equations for Engineering Science',
                    repository: '/documents/MTHE237_lectures.pdf',
                },
                {
                    code: 'MTHE 280',
                    title: 'Advanced Calculus',
                    repository: '/documents/MTHE280_lectures.pdf',
                },
            ]
        },
        {
            name: 'Fall 2024 – Winter 2025',
            courses: [
                {
                    code: 'APSC',
                    title: 'First-Year Engineering Common Core',
                    repository: 'https://queensu-ca-public.courseleaf.com/engineering-applied-sciences/first-year-studies/',
                    label: 'View courses',
                },
            ]
        }
    ];

    return (
        <div className="space-y-16">
            <Plate
                kicker="Lecture notes"
                title="Notes"
            >
                <ContourPlate terms={terms.map((term) => ({ name: term.name, codes: term.courses.map((course) => course.code) }))} />
            </Plate>

            {/* Header */}
            <section className="space-y-4">
                <p className="text-xl leading-relaxed max-w-2xl">
                    Lecture notes from my engineering studies at Queen&apos;s University.
                </p>
            </section>

            {/* Notes Section */}
            <section className="space-y-12">
                {[books, ...terms].map((term) => (
                    <div key={term.name} className="space-y-2">
                        <h3 className="plate-heading">{term.name}</h3>
                        <ol>
                            {term.courses.map((repo) => (
                                <li key={repo.code}>
                                    <a
                                        href={repo.repository}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group flex items-baseline gap-3 sm:gap-5 py-2 transition-colors hover:bg-ink-yellow/40"
                                    >
                                        <span className="plate-label w-20 shrink-0 text-ink-rose">{repo.code}</span>
                                        <span className="text-lg leading-snug group-hover:underline decoration-ink-rose/60 decoration-1 underline-offset-4">{repo.title}</span>
                                        {/* Dotted leader running out to the page reference, as in a table of contents */}
                                        <span aria-hidden="true" className="hidden sm:block flex-1 min-w-8 border-b border-dotted border-ink/50" />
                                        <span className="plate-label ml-auto shrink-0 text-ink/80">{repo.label ?? 'View PDF'} ↗</span>
                                    </a>
                                </li>
                            ))}
                        </ol>
                    </div>
                ))}
            </section>

            <section className="border-t border-ink/70 pt-6">
                <div className="flex flex-wrap gap-x-6 gap-y-3">
                    <Link href="/" className="plate-link">I. Home →</Link>
                    <Link href="/projects" className="plate-link">II. Projects →</Link>
                </div>
            </section>

            <Analytics />
        </div>
    );
}
