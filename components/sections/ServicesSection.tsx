import ServiceCard from "@/components/ui/ServiceCard";
import SectionTitle from "@/components/ui/SectionTitle";
import { services } from "@/constants/services";

export default function ServicesSection() {
  return (
    <section id="services" className="py-20 md:py-32 bg-[#0a0a0f]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="What we do"
          title="Services we offer"
          subtitle="From concept to deployment — we handle every stage of your digital journey with precision and creativity."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          {services.map((service, index) => (
            <ServiceCard
              key={service.id}
              icon={service.icon as
                | "Palette"
                | "Code2"
                | "TrendingUp"
                | "Megaphone"}
              title={service.title}
              description={service.description}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}