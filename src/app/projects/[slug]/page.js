import { caseStudies } from "@/data/caseStudies";
import { notFound } from "next/navigation";
import Image from "next/image";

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
                {study.demoNote && <p className="text-sm text-gray-500">{study.demoNote}</p>}
            </header>
            {/* ===== The Problem ===== */}
            {/* space-y-4：區塊內的元素之間留 1rem 間距（比 Hero 的 space-y-6 緊一點，因為內容較少） */}
            <section className="space-y-4">
                {/* h2 字級介於 h1（4xl/5xl）和內文（base/lg）之間，形成清楚的層級 */}
                <h2 className="text-2xl font-bold tracking-tight text-gray-900">The Problem</h2>

                {/* leading-relaxed：行高拉高，長段落比較好讀 */}
                <p className="text-gray-700 leading-relaxed">{study.problem}</p>

                {/* 引言：左邊一條粗線＋斜體＋稍大字，讓讀者一眼看出「這是使用者原話」 */}
                <blockquote className="border-l-4 border-blue-500 pl-4 py-1 text-lg italic text-gray-900">
                    &ldquo;{study.quote}&rdquo;
                    <footer className="mt-2 text-sm not-italic text-gray-500">
                        — Sherry, user interview
                    </footer>
                </blockquote>
            </section>
            {/* ===== My Role ===== */}
            <section className="space-y-4">
                {/* 和 The Problem 的 h2 用同一組 class，所有區塊標題才會長得一樣 */}
                <h2 className="text-2xl font-bold tracking-tight text-gray-900">My Role</h2>

                {/* grid：手機一欄、sm 以上三欄並排；gap-4 是卡片之間的間距 */}
                <ul className="grid gap-4 sm:grid-cols-3 list-none p-0 m-0">
                    {study.role.map((item) => (
                        // key：React 用它分辨清單裡每一筆，.map 出來的最外層元素一定要有
                        <li
                            key={item.label}
                            className="p-5 bg-white border border-gray-200 rounded-xl space-y-2">
                            {/* h3 用小字＋藍色＋大寫，當作卡片的「標籤」，不會跟 h2 搶視覺 */}
                            <h3 className="text-sm font-semibold text-blue-600 uppercase tracking-wider">
                                {item.label}
                            </h3>
                            <p className="text-sm text-gray-700 leading-relaxed">{item.detail}</p>
                        </li>
                    ))}
                </ul>
            </section>
            {/* ===== From Research to Code ===== */}
            {study.research && (
                <section className="space-y-6">
                    <h2 className="text-2xl font-bold tracking-tight text-gray-900">
                        From Research to Code
                    </h2>
                    <p className="text-gray-700 leading-relaxed">{study.research.intro}</p>

                    {/* 研究圖片：陣列裡有幾張，就顯示幾張 */}

                    <div className="space-y-4">
                        {study.research.images.map((img) => (
                            <Image
                                key={img.src}
                                src={img.src}
                                alt={img.alt}
                                width={img.width}
                                height={img.height}
                                sizes="(min-width: 768px) 768px, 100vw"
                                className="w-full rounded-xl border border-gray-200"
                            />
                        ))}
                    </div>
                    {/* 發現 → 做成什麼：電腦左右兩欄，手機上下排列 */}
                    <ul className="divide-y divide-gray-200 border-y border-gray-200 list-none p-0 m-0">
                        {study.research.findings.map((row) => (
                            <li
                                key={row.finding}
                                className="grid gap-2 py-4 sm:grid-cols-2 sm:gap-6">
                                <p className="text-sm text-gray-500 leading-relaxed">
                                    {row.finding}
                                </p>
                                <p className="text-sm text-gray-900 leading-relaxed">
                                    → {row.build}
                                </p>
                            </li>
                        ))}
                    </ul>
                    {/* Figma 設計稿和上線畫面並排 */}
                    <figure className="space-y-2">
                        <Image
                            src={study.research.comparison.src}
                            alt={study.research.comparison.alt}
                            width={study.research.comparison.width}
                            height={study.research.comparison.height}
                            sizes="(min-width: 768px) 768px, 100vw"
                            className="w-full rounded-xl border border-gray-200"
                        />
                        <figcaption className="text-sm text-gray-500">
                            {study.research.comparison.caption}
                        </figcaption>
                    </figure>
                </section>
            )}
            {/* ===== Key Features ===== */}
            <section className="space-y-8">
                <h2 className="text-2xl font-bold tracking-tight text-gray-900">Key Features</h2>

                {/* space-y-12：每個功能之間拉開，讓讀者一次只看一組「文字＋截圖」 */}
                <ul className="space-y-12 list-none p-0 m-0">
                    {/* .map 的第二個參數 index 是第幾筆（0, 1, 2…），用來做左右交錯 */}
                    {study.features.map((item, index) => {
                        // 寬大於高 → 橫圖（桌面截圖）；否則是直圖（手機截圖）
                        // 這裡要先算一個變數，所以 => 後面改用 { }，並且要自己寫 return
                        const isLandscape = item.width > item.height;

                        return (
                            <li
                                key={item.title}
                                // 橫圖：文字在上、圖在下，單欄撐滿；直圖：大螢幕兩欄並排
                                className={
                                    isLandscape
                                        ? "space-y-4"
                                        : "grid gap-6 sm:grid-cols-2 items-center"
                                }>
                                {/* 文字區 */}
                                <div className="space-y-2">
                                    <h3 className="text-lg font-semibold text-gray-900">
                                        {item.title}
                                    </h3>
                                    <p className="text-gray-700 leading-relaxed">{item.detail}</p>
                                </div>

                                {/* 截圖區：只有直圖要左右交錯，奇數筆用 sm:order-first 把圖移到左邊 */}
                                <div
                                    className={
                                        !isLandscape && index % 2 === 1 ? "sm:order-first" : ""
                                    }>
                                    <Image
                                        src={item.image}
                                        alt={item.title}
                                        // 寬高改從資料讀，每張圖都能用自己的原始比例
                                        width={item.width}
                                        height={item.height}
                                        // sizes：告訴瀏覽器圖片實際顯示多寬，Next 才會下載適當大小的檔案
                                        // 橫圖最寬約等於 max-w-3xl 的內容寬（768px）
                                        sizes={
                                            isLandscape
                                                ? "(min-width: 768px) 768px, 100vw"
                                                : "240px"
                                        }
                                        className={
                                            isLandscape
                                                ? "w-full rounded-xl border border-gray-200 shadow-md"
                                                : "w-full max-w-60 mx-auto rounded-2xl border border-gray-200 shadow-md"
                                        }
                                    />
                                </div>
                            </li>
                        );
                    })}
                </ul>
            </section>
            {/* ===== Technical Decisions ===== */}
            <section className="space-y-4">
                <h2 className="text-2xl font-bold tracking-tight text-gray-900">
                    Technical Decisions
                </h2>

                {/* divide-y：在每個 li 之間畫一條分隔線，不用自己一個個加 border */}
                <ol className="divide-y divide-gray-200 list-none p-0 m-0">
                    {study.decisions.map((item, index) => (
                        // flex：左邊編號、右邊文字並排；py-5 讓每條上下有呼吸空間
                        <li key={item.title} className="flex gap-5 py-5">
                            {/* 編號：index 從 0 開始所以 +1；padStart(2, "0") 把 1 補成 01 */}
                            {/* font-mono＋tabular-nums 讓數字等寬，01～05 會對齊 */}
                            <span className="font-mono tabular-nums text-sm font-semibold text-blue-600 pt-0.5">
                                {String(index + 1).padStart(2, "0")}
                            </span>
                            <div className="space-y-1">
                                <h3 className="font-semibold text-gray-900">{item.title}</h3>
                                <p className="text-sm text-gray-700 leading-relaxed">
                                    {item.detail}
                                </p>
                            </div>
                        </li>
                    ))}
                </ol>
            </section>
            {/* ===== Problems I Hit ===== */}
            {study.challenges && (
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold tracking-tight text-gray-900">
                        Problems I Hit
                    </h2>
                    <ul className="space-y-4 list-none p-0 m-0">
                        {study.challenges.map((item) => (
                            <li
                                key={item.title}
                                className="p-5 bg-white border border-gray-200 rounded-xl space-y-2">
                                <h3 className="font-semibold text-gray-900">{item.title}</h3>
                                <p className="text-sm text-gray-700 leading-relaxed">
                                    {item.detail}
                                </p>
                            </li>
                        ))}
                    </ul>
                </section>
            )}
            {/* ===== Outcome & Reflection ===== */}
            <section className="space-y-6">
                <h2 className="text-2xl font-bold tracking-tight text-gray-900">
                    Outcome &amp; Reflection
                </h2>

                <p className="text-gray-700 leading-relaxed">{study.outcome}</p>

                {/* 學到的事：h3 是小節標題，底下每一條用 h4（層級再往下一層） */}
                <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900">What I learned</h3>
                    <ul className="space-y-4 list-none p-0 m-0">
                        {study.learnings.map((item) => (
                            // 左邊藍色細線，跟 Problem 的引言呼應，但比較細、比較低調
                            <li
                                key={item.title}
                                className="border-l-2 border-blue-200 pl-4 space-y-1">
                                <h4 className="font-semibold text-gray-900">{item.title}</h4>
                                <p className="text-sm text-gray-700 leading-relaxed">
                                    {item.detail}
                                </p>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* 重做會改什麼：用淡藍底色框起來，當作整頁的收尾重點 */}
                <div className="p-5 bg-blue-50 rounded-xl space-y-2">
                    <h3 className="text-lg font-semibold text-gray-900">
                        What I&apos;d do differently
                    </h3>
                    <p className="text-gray-700 leading-relaxed">{study.nextTime}</p>
                </div>
            </section>
        </main>
    );
}
