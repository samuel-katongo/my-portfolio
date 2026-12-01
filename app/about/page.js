
import Link from "next/link";

export default function Home() {
    return (
        <main className="min-h-screen bg-slate-900 text-white">

            {/* HERO SECTION */}
            <section className="max-w-6xl mx-auto px-6 py-24">

                <p className="text-cyan-400 font-semibold mb-4">
                    WELCOME TO MY PORTFOLIO
                </p>

                <h1 className="text-4xl md:text-6xl font-bold mb-6">
                    Hello, I'm
                    <span className="text-cyan-400">
                        {" "}Samuel Katongo
                    </span>
                </h1>

                <h2 className="text-2xl md:text-3xl text-slate-300 mb-6">
                    Aspiring Web Developer
                </h2>

                <p className="text-slate-400 text-lg max-w-2xl leading-8 mb-8">
                    I am passionate about technology, creativity
                    and building digital experiences. I enjoy
                    learning new skills and turning ideas into
                    useful and attractive websites.
                </p>

                <div className="flex flex-wrap gap-4">

                    <Link
                        href="/projects"
                        className="bg-cyan-500 text-slate-950 px-7 py-3 rounded-lg font-bold hover:bg-cyan-400"
                    >
                        Explore My Work
                    </Link>

                    <Link
                        href="/about"
                        className="border border-cyan-400 px-7 py-3 rounded-lg hover:bg-slate-800"
                    >
                        More About Me
                    </Link>

                </div>

            </section>

            {/* ABOUT PREVIEW */}
            <section className="bg-slate-800 py-16 px-6">

                <div className="max-w-6xl mx-auto">

                    <h2 className="text-3xl font-bold mb-6">
                        A Little About Me
                    </h2>

                    <p className="text-slate-300 leading-8 max-w-3xl">
                        I am a developer growing my knowledge
                        in web development. I enjoy creating
                        websites, solving problems and exploring
                        new technologies.
                    </p>

                </div>

            </section>

            {/* SKILLS */}
            <section className="max-w-6xl mx-auto px-6 py-16">

                <h2 className="text-3xl font-bold mb-8">
                    My Skills
                </h2>

                <div className="flex flex-wrap gap-4">

                    {[
                        "HTML",
                        "CSS",
                        "JavaScript",
                        "React",
                        "Next.js",
                        "Tailwind CSS"
                    ].map((skill) => (
                        <span
                            key={skill}
                            className="bg-slate-800 border border-cyan-500 text-cyan-300 px-6 py-3 rounded-lg"
                        >
                            {skill}
                        </span>
                    ))}

                </div>

            </section>

            {/* FEATURED PROJECTS */}
            <section className="bg-slate-800 px-6 py-16">

                <div className="max-w-6xl mx-auto">

                    <h2 className="text-3xl font-bold mb-4">
                        What I've Been Building
                    </h2>

                    <p className="text-slate-400 mb-8">
                        Take a look at some of my development projects.
                    </p>

                    <Link
                        href="/projects"
                        className="inline-block bg-cyan-500 text-slate-950 px-7 py-3 rounded-lg font-bold hover:bg-cyan-400"
                    >
                        View All Projects
                    </Link>

                </div>

            </section>

            {/* CONTACT */}
            <section className="max-w-6xl mx-auto px-6 py-20 text-center">

                <h2 className="text-3xl font-bold mb-4">
                    Let's Connect
                </h2>

                <p className="text-slate-400 mb-8">
                    Interested in working together or discussing
                    technology? I'd love to hear from you.
                </p>

                <Link
                    href="/about"
                    className="border border-cyan-400 text-cyan-300 px-7 py-3 rounded-lg hover:bg-slate-800"
                >
                    Get To Know Me
                </Link>

            </section>

<section className="max-w-6xl mx-auto px-6 py-20 text-center">

    <h2 className="text-3xl font-bold mb-4">
        Let's Connect
    </h2>

    <p className="text-slate-400 mb-6">
        Interested in working with me?
        Feel free to send me an email.
    </p>

    <a
        href="mailto:YOUR_EMAIL@gmail.com"
        className="bg-cyan-500 text-slate-950 px-7 py-3 rounded-lg font-bold"
    >
        Email Me
    </a>

</section>

        </main>
    );
}
