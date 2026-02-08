import Image from "next/image";

export default function Portfolio() {
  // Placeholder images - in a real app, these would come from config or a CMS
  const images = [1, 2, 3, 4, 5, 6];

  return (
    <section id="portfolio" className="py-12 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
            Our Work
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Check out some of our recent cuts and styles.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((item) => (
            <div
              key={item}
              className="relative aspect-square overflow-hidden rounded-md bg-muted hover:opacity-90 transition-opacity cursor-pointer group"
            >
              <Image
                src={`/Images/Image${item}.png`}
                alt={`Portfolio Item ${item}`}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="text-primary hover:underline underline-offset-4 font-medium"
          >
            View more on Instagram &rarr;
          </a>
        </div>
      </div>
    </section>
  );
}
