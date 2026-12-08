import Container from "../ui/Container";
import Button from "../ui/Button";

export default function CtaBand({ title, body, cta, href, second }: { title: string; body: string; cta: string; href: string; second?: { label: string; href: string } }) {
  return (
    <section className="bg-forest-800 text-white">
      <Container className="flex flex-col items-start justify-between gap-8 py-14 md:flex-row md:items-center">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold sm:text-4xl">{title}</h2>
          <p className="mt-3 text-white/80">{body}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button href={href} variant="light">{cta}</Button>
          {second && <Button href={second.href} variant="ghost">{second.label}</Button>}
        </div>
      </Container>
    </section>
  );
}
