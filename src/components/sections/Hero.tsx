import Link from "next/link";
import { siteConfig } from "@/config/site";

export default function Hero() {
  return (
    <section className="relative flex min-h-[80vh] w-full flex-col items-center justify-center overflow-hidden bg-black text-white">
      {/* Background Image Placeholder - using a dark overlay for now */}
      <div className="absolute inset-0 z-0 opacity-40 bg-[url('/Images/Image0.png')] bg-cover bg-center bg-no-repeat grayscale" />
      <div className="absolute inset-0 z-0 bg-black/60" />

      <div className="container relative z-10 flex flex-col items-center gap-4 text-center px-4">
        <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl uppercase text-white drop-shadow-lg">
          Experience the{" "}
          <span className="text-primary-foreground/80 text-gray-300">
            Difference
          </span>
        </h1>
        <p className="max-w-[700px] text-gray-300 md:text-xl lg:text-2xl drop-shadow-md">
          {siteConfig.description}
        </p>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <Link
            href="https://calendar.google.com"
            className="inline-flex h-12 items-center justify-center rounded-sm bg-white px-8 text-sm font-medium text-black shadow transition-colors hover:bg-gray-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 uppercase tracking-widest"
          >
            Book Appointment
          </Link>
          <Link
            href="#services"
            className="inline-flex h-12 items-center justify-center rounded-sm border border-white bg-transparent px-8 text-sm font-medium text-white shadow-sm transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 uppercase tracking-widest"
          >
            View Services
          </Link>
        </div>
      </div>
    </section>
  );
}
