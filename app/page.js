
import Link from "next/link";

export default function Home() {
    return (
        <main className="min-h-screen bg-slate-900 text-white">

            <section className="max-w-6xl mx-auto px-6 py-24 text-center">

                <p className="text-cyan-400 font-semibold mb-4">
                    WELCOME TO MY PORTFOLIO
                </p>

                <h1 className="text-4xl md:text-6xl font-bold mb-6">
                    Hello, I'm a
                    <span className="text-cyan-400"> Web Developer</span>
                </h1>

                <p className="text-slate-300 max-w-2xl mx-auto mb-8">
                    I create modern and responsive websites.
                    Explore my portfolio to learn more about me
                    and view the projects I have developed.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">

                    <Link
                        href="/projects"
                        className="bg-cyan-500 text-slate-950 px-7 py-3 rounded-lg font-semibold hover:bg-cyan-400"
                    >
                        View My Projects
                    </Link>

                    <Link
                        href="/about"
                        className="border border-cyan-400 px-7 py-3 rounded-lg hover:bg-slate-800"
                    >
                        About Me
                    </Link>

                </div>

            </section>

        </main>
    );
}
