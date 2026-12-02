import { ButtonLink } from "@/components/Button";

export default function NotFound() {
  return (
    <section className="section-dark flex min-h-screen items-center py-32">
      <div className="wrap text-center">
        <p className="eyebrow text-ember">Error 404</p>
        <h1 className="display mt-6">Page not found.</h1>
        <p className="lead mx-auto mt-6 text-paper/70">The page you are looking for does not exist or has moved.</p>
        <div className="mt-10 flex justify-center gap-4">
          <ButtonLink href="/">Back to Home</ButtonLink>
          <ButtonLink href="/contact" variant="ghost-dark">
            Contact Us
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
