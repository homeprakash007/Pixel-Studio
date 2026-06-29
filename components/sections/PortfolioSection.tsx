import SectionTitle from "@/components/ui/SectionTitle";
import PortfolioCard from "@/components/ui/PortfolioCard";
import { projects } from "@/constants/portfolio";

export default function PortfolioSection() {
  return (
    <section id="portfolio" className="py-20 md:py-32 bg-[#0d0d14]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="Our work"
          title="Recent projects"
          subtitle="A selection of projects we're proud of — spanning design, development, and brand strategy."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
          {projects.map((project, index) => (
            <PortfolioCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
