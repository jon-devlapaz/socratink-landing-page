import { Footer } from "@/components/site/Footer";
import { Nav } from "@/components/site/Nav";
import { contact, supportEmail } from "@/lib/content";

export const metadata = {
  title: { absolute: contact.title },
  description: contact.description,
};

export default function ContactPage() {
  const emailHref = `mailto:${supportEmail}`;

  return (
    <div className="relative flex flex-1 flex-col bg-paper">
      <Nav />
      <main className="content-wrap flex-1 pt-28 pb-16 sm:pt-36">
        <h1 className="notebook-display">{contact.title}</h1>
        <p className="mt-5 max-w-[42ch] leading-relaxed text-tx-2">
          {contact.introduction}{" "}
          <a href={emailHref} className="text-accent underline underline-offset-4">{supportEmail}</a>.
        </p>
        <section aria-labelledby="accessibility" className="mt-12 max-w-[42ch] border-t border-rule pt-8">
          <h2
            id="accessibility"
            tabIndex={-1}
            className="scroll-mt-[calc(5rem+env(safe-area-inset-top))] font-serif text-2xl text-tx"
          >
            {contact.accessibilityTitle}
          </h2>
          <p className="mt-3 leading-relaxed text-tx-2">{contact.accessibilityBody}</p>
          <a
            href={`${emailHref}?subject=${encodeURIComponent(contact.accessibilitySubject)}`}
            className="mt-2 inline-flex min-h-11 items-center text-accent underline underline-offset-4"
          >
            {contact.accessibilityAction}
          </a>
        </section>
      </main>
      <Footer />
    </div>
  );
}
