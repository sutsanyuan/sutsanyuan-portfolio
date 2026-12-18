export const caseStudies = {
    meowidea: {
        title: "MEOW!DEA — Weekly Meal Planner",
        tagline:
            "From a friend's Sunday meal-planning chore to a tested, production-ready Next.js app.",
        // Hero 用：技術標籤與兩個連結
        tags: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS", "Vitest", "UX Design"],
        demo: "https://zhuyi-rho.vercel.app",
        github: "https://github.com/sutsanyuan/zhuyi",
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
                detail: "Designed the screens in Figma and turned them into Tailwind design tokens.",
            },
            {
                label: "Development",
                detail: "Built the app end to end with Next.js, Supabase and TypeScript, with unit tests and CI on every pull request.",
            },
        ],
    },
};
