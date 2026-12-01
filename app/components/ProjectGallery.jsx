
"use client";

import { useState } from "react";
import ProjectCard from "./ProjectCard";

const projects = [
    {
        id: 1,
        title: "Student Planner",
        category: "Web Development",
        description: "A planner that helps students organise tasks and daily activities.",
        link: "https://react.dev/"
    },
    {
        id: 2,
        title: "SK PA TOWN Blog",
        category: "Web Design",
        description: "A blog sharing sneaker news, fashion tips and trends.",
        link: "https://developer.mozilla.org/"
    },
    {
        id: 3,
        title: "Expense Tracker",
        category: "Web Development",
        description: "A website for recording and tracking personal expenses.",
        link: "https://nextjs.org/"
    }
];

export default function ProjectGallery() {
    const [category, setCategory] = useState("All");

    const filteredProjects = category === "All"
        ? projects
        : projects.filter((project) => project.category === category);

    return (
        <section>

            <div className="flex flex-wrap gap-3 mb-8">

                {["All", "Web Development", "Web Design"].map((item) => (
                    <button
                        key={item}
                        onClick={() => setCategory(item)}
                        className={`px-5 py-2 rounded-lg ${
                            category === item
                                ? "bg-cyan-500 text-slate-950"
                                : "bg-slate-800 text-white"
                        }`}
                    >
                        {item}
                    </button>
                ))}

            </div>

            {filteredProjects.length === 0 ? (
                <p>No projects found in this category.</p>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                    {filteredProjects.map((project) => (
                        <ProjectCard
                            key={project.id}
                            title={project.title}
                            description={project.description}
                            category={project.category}
                            link={project.link}
                        />
                    ))}

                </div>
            )}

        </section>
    );
}
