export const caseStudies = {
    meowidea: {
        title: "MEOW!DEA — Weekly Meal Planner",
        tagline:
            "From a friend's Sunday meal-planning chore to a tested, production-ready Next.js app.",
        // Hero 用：技術標籤與兩個連結
        tags: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS", "Vitest", "UX Design"],
        demo: "https://zhuyi-rho.vercel.app",
        github: "https://github.com/sutsanyuan/zhuyi",
        demoNote: "No sign-up needed: tap 「免登入試用 Demo」 on the login page.",
        problem:
            "Sherry cooks dinner four nights a week and packs the leftovers as next-day lunchboxes. Every Sunday she spent 30–60 minutes going back and forth with ChatGPT just to settle the menu. It had to fit her rules: under 40 minutes per meal, no dish repeated within two weeks, and a long list of ingredients she won't eat. Then she turned it into a shopping list by hand.",
        quote: "The most annoying part is deciding what to cook.",
        role: [
            {
                label: "UX Research",
                detail: "Interviewed Sherry, then built a persona and a weekly journey map to find the real pain point.",
            },
            {
                label: "UI Design",
                detail: "Created the wireframes and first prototype in Figma, refined the final UI together with Sherry, then turned it into Tailwind design tokens with dark mode support.",
            },
            {
                label: "Development",
                detail: "Built the app end to end with Next.js, Supabase and TypeScript, with unit tests and CI on every pull request.",
            },
        ],
        research: {
            intro: "I mapped Sherry's week from Sunday planning to the next day's lunchbox. Deciding the menu was the lowest point of the week: 30–60 minutes, and she had to explain the same preferences every time. Each pain point became a rule in the app.",
            images: [
                {
                    src: "/images/case-studies/meowidea/persona.png",
                    alt: "Persona of Sherry: lifestyle, goals, constraints and ingredients she won't eat",
                    width: 1280,
                    height: 1411,
                },
                {
                    src: "/images/case-studies/meowidea/journey-map.png",
                    alt: "Weekly journey map from planning on Sunday to eating the lunchbox, with emotion scores",
                    width: 1880,
                    height: 1009,
                },
            ],
            findings: [
                {
                    finding:
                        "Planning took 30–60 minutes every Sunday, explaining the same preferences to ChatGPT again.",
                    build: "One tap plans the week from 209 recipes. Her rules (a main and a vegetable each day, in season, no repeats) live in tested code.",
                },
                {
                    finding: "She cooks four nights a week: Sunday, Monday, Tuesday and Thursday.",
                    build: "The planner fills exactly those four days, each with a portion switch: four, two or skip.",
                },
                {
                    finding:
                        "Plans change. A dinner out means the list and the menu no longer match.",
                    build: "Any day can be set to skip, and its ingredients drop out of the shopping list.",
                },
                {
                    finding:
                        "She shops stall by stall at a traditional market, and her list wasn't grouped.",
                    build: "The list is grouped by store section, and the same ingredient is merged across days.",
                },
                {
                    finding: "She portions and freezes meat as soon as she gets home.",
                    build: "Meat and seafood for Thursday are marked to freeze.",
                },
                {
                    finding: "Soy sauce, salt and other staples are always in the kitchen.",
                    build: "Pantry staples are left out of the shopping list.",
                },
                {
                    finding: "“I don't need the instructions.” She only wants the result.",
                    build: "Dish cards show the name and key ingredients, no recipe steps.",
                },
            ],
            comparison: {
                src: "/images/case-studies/meowidea/figma-vs-live.png",
                alt: "The home screen in Figma next to the same screen in the live app",
                width: 1380,
                height: 1358,
                caption:
                    "The home screen in Figma and in the live app. Colors come from Figma variables, mapped into Tailwind tokens.",
            },
        },

        features: [
            {
                title: "Plans the week",
                detail: "Picks a main and a vegetable dish for each day from 209 home recipes, following Sherry's rules: in season, no repeats, no ingredients she won't eat.",
                image: "/images/case-studies/meowidea/home.png",
                width: 540,
                height: 1097,
            },
            {
                title: "Adjusts portions and swaps dishes",
                detail: "Each day can be cooked for four, for two, or skipped. Tap ⇄ on any dish to get three alternatives that still follow the rules.",
                image: "/images/case-studies/meowidea/plan.png",
                width: 540,
                height: 1097,
            },
            {
                title: "Builds one shopping list",
                detail: "Merges the same ingredient across days, groups items by store section, leaves out pantry staples, and lets her tick items off in the store.",
                image: "/images/case-studies/meowidea/shopping.png",
                width: 540,
                height: 1097,
            },
        ],
        decisions: [
            {
                title: "Business rules as pure functions",
                detail: "All planning, season, week and shopping logic lives in lib/ with no UI or database code. Randomness is passed in as a parameter, so 'random' picks become predictable in tests. 36 unit tests cover these rules.",
            },
            {
                title: "Security in the database, not the app",
                detail: "Row Level Security policies (auth.uid() = user_id) make sure users can never read each other's menus, even if a query forgets to filter.",
            },
            {
                title: "Read with links, write with forms",
                detail: "Browsing, like viewing swap candidates, is plain navigation. Anything that changes data goes through a Server Action, which keeps client-side JavaScript small.",
            },
            {
                title: "Design tokens from Figma",
                detail: "Figma variables became semantic CSS variables (ink, surface, line…) mapped into Tailwind, so dark mode is one media query instead of a second set of classes.",
            },
            {
                title: "Every change through a pull request",
                detail: "One feature per branch. GitHub Actions runs type checking, lint and tests on every PR before it can be merged.",
            },
        ],
        challenges: [
            {
                title: "The first production build failed",
                detail: "Everything worked locally, but the Vercel build stopped with hundreds of “module not found” errors from Noto Sans TC. A Traditional Chinese font is split into hundreds of subset files, and the Turbopack production build couldn't resolve them. I switched production builds to webpack, kept Turbopack for local development, and confirmed the fix with a local next build before redeploying.",
            },
            {
                title: "A green build that still wouldn't go live",
                detail: "The next build finished, but Vercel refused to deploy it. The reason was at the very end of the log: the Next.js version I started with had a known security vulnerability (CVE-2025-66478). I upgraded to the patched 15.5.29, which stays within the same minor version, then ran the tests and the build again.",
            },
            {
                title: "A login wall in front of a portfolio project",
                detail: "Email sign-in kept each user's data private, but it also meant recruiters had to sign up to see anything. I added a guest demo with Supabase anonymous sign-in. Each visitor gets a temporary account with its own user id, so the existing Row Level Security rules work without a single SQL change.",
            },
        ],
        // ===== Outcome & Reflection =====
        outcome:
            "Live on Vercel, with a one-click guest demo so anyone can try it without an email. Built across 18 pull requests, with 36 unit tests and CI on every change.",
        learnings: [
            {
                title: "Where code belongs",
                detail: 'Server vs. client components, Server Actions, environment variables and Row Level Security were all new to me. Splitting the app into lib/, actions, pages and components taught me to ask "where should this run, and who is allowed to do it?" before writing code.',
            },
            {
                title: "Building for one user vs. many",
                detail: "Sherry had very specific rules. I kept them as configurable options instead of hard-coding them, so the app could still work for someone else.",
            },
            {
                title: "Scope is a design decision",
                detail: "I spent time debating a paid AI feature before the core flow was done, and it delayed the launch.",
            },
            {
                title: "Working with AI",
                detail: "I used Claude as a pair programmer. It drafted much of the code and explained new concepts; I wrote core rules like the dish filters myself, reviewed every change in a pull request, and kept a running list of concepts to review.",
            },
        ],
        nextTime:
            'Write down the MVP and a "not in this version" list before building, so ideas like the paid AI feature wait until the core flow ships.',
    },
};
