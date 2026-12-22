import React from "react";
import Link from "next/link";
import { projects } from "@/data/projects";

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
                        <article
                            key={index}
                            className="p-6 bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow-md transition flex flex-col justify-between space-y-6">
                            <div className="space-y-3">
                                <h3 className="text-xl font-bold text-gray-900">{project.title}</h3>
                                <p className="text-gray-600 text-sm leading-relaxed">
                                    {project.description}
                                </p>
                                <ul className="flex flex-wrap gap-2 pt-2 list-none p-0 m-0">
                                    {project.tags.map((tag, i) => (
                                        <li
                                            key={i}
                                            className="px-2.5 py-1 text-xs font-medium text-blue-600 bg-blue-50 rounded-md">
                                            {tag}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="flex flex-wrap gap-4 pt-4 border-t border-gray-100">
                                {/* 有 slug 才顯示 Case Study 連結；&& 的意思是「左邊成立才顯示右邊」 */}
                                {project.slug && (
                                    <Link
                                        href={`/projects/${project.slug}`}
                                        className="text-sm font-medium text-gray-900 hover:text-blue-600 transition">
                                        Case Study →
                                    </Link>
                                )}

                                <a
                                    href={project.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-sm font-medium text-gray-700 hover:text-gray-900 transition">
                                    GitHub →
                                </a>

                                {/* 判斷如果是站內路徑用 Link，外部網址用 a */}
                                {project.demo.startsWith("/") ? (
                                    <Link
                                        href={project.demo}
                                        className="text-sm font-medium text-blue-600 hover:text-blue-700 transition">
                                        Live Demo →
                                    </Link>
                                ) : (
                                    <a
                                        href={project.demo}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-sm font-medium text-blue-600 hover:text-blue-700 transition">
                                        Live Demo →
                                    </a>
                                )}
                            </div>
                        </article>
                    ))}
                </div>
            </section>
            <section className="space-y-6">
                <h2 className="text-2xl font-bold">Mini Projects</h2>
                <div className="grid gap-8 sm:grid-cols-2">
                    {miniProjects.map((project, index) => (
                        <article
                            key={index}
                            className="p-6 bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow-md transition flex flex-col justify-between space-y-6">
                            <div className="space-y-3">
                                <h3 className="text-xl font-bold text-gray-900">{project.title}</h3>
                                <p className="text-gray-600 text-sm leading-relaxed">
                                    {project.description}
                                </p>
                                <ul className="flex flex-wrap gap-2 pt-2 list-none p-0 m-0">
                                    {project.tags.map((tag, i) => (
                                        <li
                                            key={i}
                                            className="px-2.5 py-1 text-xs font-medium text-blue-600 bg-blue-50 rounded-md">
                                            {tag}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="flex flex-wrap gap-4 pt-4 border-t border-gray-100">
                                {/* 有 slug 才顯示 Case Study 連結；&& 的意思是「左邊成立才顯示右邊」 */}
                                {project.slug && (
                                    <Link
                                        href={`/projects/${project.slug}`}
                                        className="text-sm font-medium text-gray-900 hover:text-blue-600 transition">
                                        Case Study →
                                    </Link>
                                )}

                                <a
                                    href={project.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-sm font-medium text-gray-700 hover:text-gray-900 transition">
                                    GitHub →
                                </a>

                                {/* 判斷如果是站內路徑用 Link，外部網址用 a */}
                                {project.demo.startsWith("/") ? (
                                    <Link
                                        href={project.demo}
                                        className="text-sm font-medium text-blue-600 hover:text-blue-700 transition">
                                        Live Demo →
                                    </Link>
                                ) : (
                                    <a
                                        href={project.demo}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-sm font-medium text-blue-600 hover:text-blue-700 transition">
                                        Live Demo →
                                    </a>
                                )}
                            </div>
                        </article>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Projects;
