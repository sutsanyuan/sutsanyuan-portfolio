import Link from "next/link";
import Image from "next/image";

export default function ProjectCard({ project, wide = false, compact = false }) {
    return (
        <article
            className={`overflow-hidden bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow-md transition flex flex-col justify-between ${
                wide ? "sm:col-span-2 sm:flex-row" : ""
            }`}>
            {project.image && (
                <div
                    style={{ "--image-bg": project.imageBg }}
                    className={`relative aspect-[1200/630] ${
                        wide ? "sm:w-1/2 sm:shrink-0 sm:aspect-auto sm:bg-(--image-bg)" : ""
                    }`}>
                    <Image
                        src={project.image}
                        alt={`${project.title} preview`}
                        fill
                        sizes="(min-width:1024px) 448px, (min-width:640px) 50vw, 100vw"
                        className={wide ? "object-cover sm:object-contain" : "object-cover"}
                    />
                </div>
            )}
            <div className={`flex flex-col flex-1 justify-between space-y-6 ${compact ? "p-5" : "p-6"}`}>
                <div className="space-y-3">
                    <h3 className={`font-bold text-gray-900 ${compact ? "text-base" : "text-xl"}`}>
                        {project.title}
                    </h3>
                    <p className={`text-gray-600 text-sm leading-relaxed ${compact ? "line-clamp-3" : ""}`}>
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
            </div>
        </article>
    );
}
