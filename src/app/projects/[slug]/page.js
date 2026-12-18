import { caseStudies } from "@/data/caseStudies";
import { notFound } from "next/navigation";

export default async function CaseStudyPage({ params }) {
    const { slug } = await params;
    const study = caseStudies[slug];
    if (!study) notFound();

    return (
        // 文章型頁面用較窄的 max-w-3xl，一行字不會太長，比較好讀
        <main className="max-w-3xl mx-auto px-6 sm:px-12 py-16 space-y-16">
            {/* ===== Hero ===== */}
            <header className="space-y-6">
                {/* 小標：告訴讀者這是 case study */}
                <p className="text-sm font-medium text-blue-600 uppercase tracking-wider">
                    Case Study
                </p>

                <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-gray-900">
                    {study.title}
                </h1>

                <p className="text-lg text-gray-600 leading-relaxed">{study.tagline}</p>

                {/* 技術標籤：tags 是陣列，所以用 .map 一個個變成 <li> */}
                <ul className="flex flex-wrap gap-2 list-none p-0 m-0">
                    {study.tags.map((tag) => (
                        <li
                            key={tag}
                            className="px-2.5 py-1 text-xs font-medium text-blue-600 bg-blue-50 rounded-md">
                            {tag}
                        </li>
                    ))}
                </ul>

                {/* 兩個按鈕：主要動作（Live Demo）用實心，次要（GitHub）用外框 */}
                <div className="flex flex-wrap gap-3 pt-2">
                    <a
                        href={study.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-5 py-2.5 text-sm font-medium text-white bg-gray-900 rounded-lg hover:bg-gray-700 transition">
                        Live Demo →
                    </a>
                    <a
                        href={study.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-5 py-2.5 text-sm font-medium text-gray-900 border border-gray-300 rounded-lg hover:bg-gray-50 transition">
                        GitHub →
                    </a>
                </div>
            </header>
        </main>
    );
}
