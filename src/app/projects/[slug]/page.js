export default async function CaseStudyPage({ params }) {
    const { slug } = await params;
    return <h1>{slug}</h1>;
}
