import { siteConfig, services } from "@/config/site";

export default function Services() {
  return (
    <section id="services" className="py-12 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
            Our Services
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Review our range of premium grooming services designed for the
            modern gentleman.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-background rounded-lg p-8 shadow-sm border border-border/50 hover:border-primary/50 transition-colors"
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold">{service.name}</h3>
                <span className="text-lg font-semibold text-primary">
                  {service.price}
                </span>
              </div>
              <p className="text-muted-foreground mb-4 min-h-[3rem]">
                {service.description}
              </p>
              <div className="flex items-center text-sm text-muted-foreground border-t pt-4 mt-auto">
                <span className="font-medium mr-2">Duration:</span>{" "}
                {service.duration}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-6">
            Looking for something custom? specific consultation available.
          </p>
        </div>
      </div>
    </section>
  );
}
