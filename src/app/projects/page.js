import React from "react";
import { projects } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";

const Projects = () => {
    const featuredProjects = projects.filter((project) => project.featured);
    const miniProjects = projects.filter((project) => !project.featured);
    return (
        <div className="max-w-5xl mx-auto px-6 sm:px-12 py-16 space-y-12">
            <header className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tight text-gray-900">Projects</h1>
                <p className="text-gray-500">A selection of things I&apos;ve built recently.</p>
            </header>

            <section className="space-y-6">
                <h2 className="text-2xl font-bold">Featured Projects</h2>
                <div className="grid gap-8 sm:grid-cols-2">
                    {featuredProjects.map((project, index) => (
                        <ProjectCard key={project.title} project={project} wide={index === 0} />
                    ))}
                </div>
            </section>
            <section className="space-y-6">
                <h2 className="text-2xl font-bold">Mini Projects</h2>
                <div className="grid gap-8 lg:grid-cols-3 sm:grid-cols-2">
                    {miniProjects.map((project) => (
                        <ProjectCard key={project.title} project={project} compact />
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Projects;
