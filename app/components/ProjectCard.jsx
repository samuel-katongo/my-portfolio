
"use client";

import { useState } from "react";

function ProjectCard({ title, description, category, link }) {

    const [likes, setLikes] = useState(0);

    return (
        <article className="bg-slate-800 p-6 rounded-xl border border-slate-700">

            <p className="text-cyan-400 text-sm mb-3">
                {category}
            </p>

            <h2 className="text-2xl font-bold mb-4">
                {title}
            </h2>

            <p className="text-slate-300 mb-6">
                {description}
            </p>

            <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan-400 hover:underline"
            >
                View Project
            </a>

            <div className="mt-6">
                <button
                    onClick={() => setLikes(likes + 1)}
                    className="bg-cyan-500 text-slate-950 px-4 py-2 rounded-lg font-semibold hover:bg-cyan-400 focus:ring-2 focus:ring-cyan-300"
                    aria-label={`Like ${title}`}
                >
                    Like ♥ {likes}
                </button>
            </div>

        </article>
    );
}

export default ProjectCard;
