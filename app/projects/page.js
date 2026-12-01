
import ProjectGallery from "../components/ProjectGallery";

export default function Projects() {
    return (
        <main className="min-h-screen bg-slate-900 text-white px-6 py-16">

            <section className="max-w-6xl mx-auto">

                <h1 className="text-4xl font-bold text-cyan-400 mb-4">
                    My Projects
                </h1>

                <p className="text-slate-300 mb-10">
                    Explore the projects I have worked on.
                </p>

                <ProjectGallery />

            </section>

        </main>
    );
}
