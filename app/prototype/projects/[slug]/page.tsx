import { projects } from "@/data/projects";
import { notFound } from "next/navigation";
import CryoProjectPage from "@/components/CryoProjectPage";
import CryoComingSoon from "@/components/CryoComingSoon";
import CryoHeroPrototype from "@/components/CryoHeroPrototype";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export const metadata = {
  title: "Prototype — Project",
  robots: { index: false, follow: false },
};

export default async function PrototypeProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();
  if (project.comingSoon) return <CryoComingSoon project={project} />;
  // The hybrid feed system gets the full scroll-driven exploded hero + sheets.
  if (slug === "hybrid-rocket-feed-system") return <CryoHeroPrototype />;
  return <CryoProjectPage project={project} />;
}
