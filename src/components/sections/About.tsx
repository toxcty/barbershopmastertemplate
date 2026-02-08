import Image from "next/image";
import { barberProfiles } from "@/config/site";

export default function About() {
  return (
    <section
      id="about"
      className="py-12 md:py-20 bg-background text-foreground"
    >
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col gap-20">
          {barberProfiles.map((profile, index) => (
            <div
              key={profile.name}
              className={`flex flex-col ${
                index % 2 === 1 ? "md:flex-row-reverse" : "md:flex-row"
              } items-center gap-12`}
            >
              {/* Image Side */}
              <div className="w-full md:w-1/2 relative aspect-square md:aspect-[4/5] overflow-hidden rounded-lg bg-muted">
                <Image
                  src={profile.image}
                  alt={profile.name}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Text Side */}
              <div className="w-full md:w-1/2 space-y-6 text-center md:text-left">
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                  {profile.tagline || "Barber Profile"}
                </h2>
                <div className="space-y-4 text-muted-foreground text-lg">
                  <p>{profile.bio}</p>
                  {index === 0 && (
                    <p>
                      We believe that grooming is an essential part of a man's
                      character. Our shop is a sanctuary where tradition meets
                      modern style. Come in, relax, and leave looking your
                      absolute best.
                    </p>
                  )}
                </div>

                <div className="pt-4">
                  <div className="inline-block border-l-4 border-primary pl-4">
                    <p className="font-semibold text-xl text-foreground">
                      {profile.name}
                    </p>
                    <p className="text-muted-foreground">{profile.role}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
