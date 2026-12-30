import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-b from-navy-50/60 to-white px-6 py-24">
      <div className="mx-auto max-w-lg text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
          404 Error
        </p>
        <h1 className="mt-4 font-serif text-5xl font-semibold text-navy-900 sm:text-6xl">
          Page not found
        </h1>
        <p className="mt-6 text-base leading-relaxed text-slate-600">
          Sorry, the page you are looking for doesn&apos;t exist or may have
          been moved. You can return to the homepage to continue exploring.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link href="/" className="btn-primary">
            <Home className="h-4 w-4" aria-hidden="true" />
            Go to Homepage
          </Link>
          <Link href="/#contact" className="btn-secondary">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Contact
          </Link>
        </div>
        <p className="mt-14 font-serif text-lg text-navy-800">
          Mahafuzur Rahaman Bappy
        </p>
      </div>
    </main>
  );
}
