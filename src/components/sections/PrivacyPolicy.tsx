import FadeUp from "@/components/ui/FadeUp";
import RevealText from "@/components/ui/RevealText";

// Written to describe exactly what this site actually does, and nothing more.
// The site sets no cookies, runs no analytics and loads no third-party
// scripts; fonts are self-hosted at build time. The only data collected is
// what a visitor types into the enquiry form. Keeping the policy narrow is
// deliberate: a policy that promises less than it can deliver is a liability.

const LAST_UPDATED = "15 December 2026";

type Section = { heading: string; body: string[]; list?: string[] };

const sections: Section[] = [
  {
    heading: "Who we are",
    body: [
      "This website is operated by Atul Vilas Gade, trading as AVG Traders, an exporter of fresh and dehydrated onion products and fresh ginger, based in Nashik, Maharashtra, India.",
      "If you have a question about this policy or about information you have sent us, write to business@avgtraders.com.",
    ],
  },
  {
    heading: "What we collect",
    body: [
      "We collect only what you choose to send us. If you fill in the enquiry form on this website, we receive the details you enter:",
    ],
    list: [
      "Your name",
      "Your email address",
      "Your company name, if you give one",
      "Your phone or WhatsApp number, if you give one",
      "Your country of import",
      "The product you are interested in, and an estimated quantity",
      "Any message you write",
    ],
  },
  {
    heading: "What we do not collect",
    body: [
      "This website does not set cookies, does not run analytics or advertising scripts, and does not use tracking pixels. Fonts are served from this website itself rather than from a third party, so simply reading these pages does not report your visit to anyone else.",
      "We do not ask for, and will never ask for, financial information through this website. Bank account details, card numbers and identity documents are never collected here.",
    ],
  },
  {
    heading: "How we use it",
    body: [
      "We use your details for one purpose: to respond to your enquiry and to carry on the business correspondence that follows from it — sending a quotation, agreeing specifications, and arranging a shipment.",
      "We do not sell your details, rent them, or share them for anyone else's marketing. We do not add you to a mailing list from a form submission alone.",
    ],
  },
  {
    heading: "Where it is stored",
    body: [
      "Enquiries submitted through this website are recorded in a private Google Sheet in our own Google account, and are also handled by email. Google acts as our service provider for that storage and processes the data on our behalf under its own terms.",
      "Our hosting provider keeps standard server access logs, which may include your IP address and the pages requested. These are generated automatically by the server, are used for security and troubleshooting, and are not combined by us with your enquiry.",
    ],
  },
  {
    heading: "If you contact us on WhatsApp",
    body: [
      "The WhatsApp buttons on this website open a conversation in WhatsApp, which is operated by Meta. Anything you send there is handled under WhatsApp's own privacy terms, not ours. We keep the conversation so that we can continue dealing with you.",
      "Links to our LinkedIn and Instagram profiles take you to those platforms, which have their own privacy policies. We have no control over what they collect once you leave this website.",
    ],
  },
  {
    heading: "How long we keep it",
    body: [
      "We keep enquiry details for as long as we may reasonably need them for the business relationship, and for as long afterwards as tax, customs and export records are required to be retained under Indian law. We review and remove what is no longer needed.",
    ],
  },
  {
    heading: "Your choices",
    body: [
      "Write to business@avgtraders.com and you may ask us to tell you what details of yours we hold, correct anything that is wrong, or delete your details where we are not required to keep them. Please send the request from the email address you originally used, or give us enough information to find your enquiry, so that we do not disclose anyone's details to the wrong person.",
      "We will respond within a reasonable time. Where the law requires us to retain a record, we will say so rather than quietly keep it.",
    ],
  },
  {
    heading: "Security",
    body: [
      "This website is served over HTTPS and we take reasonable steps to protect the information you send us. No method of transmission or storage is completely secure, and we cannot guarantee absolute security — so please do not send sensitive documents or financial details through the enquiry form.",
    ],
  },
  {
    heading: "Children",
    body: [
      "This is a business-to-business website. It is not directed at children and we do not knowingly collect information from them.",
    ],
  },
  {
    heading: "Changes to this policy",
    body: [
      "We may update this policy as the website or our practices change. The date at the top shows when it was last revised. Material changes will be reflected here rather than announced individually.",
    ],
  },
];

export default function PrivacyPolicy() {
  return (
    <section className="pt-32 lg:pt-44 pb-24 lg:pb-32 bg-cream">
      <div className="max-w-3xl mx-auto px-6 lg:px-12">
        <FadeUp>
          <p className="font-fraunces text-base sm:text-lg tracking-[0.2em] uppercase text-terracotta mb-6">
            Privacy
          </p>
        </FadeUp>

        <RevealText
          as="h1"
          className="font-poppins font-bold text-3xl sm:text-4xl lg:text-5xl text-soil leading-tight"
        >
          What we do with what you send us.
        </RevealText>

        <FadeUp delay={0.25}>
          <p className="mt-5 text-soil/65 font-poppins text-base leading-relaxed">
            Short version: we collect only what you type into the enquiry form,
            we use it to answer you, and we don&apos;t track you while you read
            this. The detail is below.
          </p>
          <p className="mt-4 font-poppins text-xs uppercase tracking-widest text-soil/40">
            Last updated {LAST_UPDATED}
          </p>
        </FadeUp>

        <div className="mt-14 lg:mt-20 space-y-10 lg:space-y-12">
          {sections.map((section, i) => (
            <FadeUp key={section.heading} delay={Math.min(i * 0.04, 0.3)}>
              <div>
                <h2 className="font-poppins font-bold text-soil text-lg sm:text-xl leading-snug">
                  {section.heading}
                </h2>
                {section.body.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 40)}
                    className="mt-4 font-poppins text-sm sm:text-base text-soil/70 leading-relaxed"
                  >
                    {paragraph}
                  </p>
                ))}
                {section.list && (
                  <ul className="mt-4 space-y-2">
                    {section.list.map((item) => (
                      <li
                        key={item}
                        className="font-poppins text-sm sm:text-base text-soil/70 leading-relaxed flex gap-3"
                      >
                        <span aria-hidden="true" className="text-terracotta shrink-0">
                          &mdash;
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </FadeUp>
          ))}
        </div>

        <FadeUp delay={0.1}>
          <div className="mt-16 lg:mt-20 rounded-2xl bg-soil/5 border border-soil/10 p-6 lg:p-8">
            <h2 className="font-poppins font-bold text-soil text-base mb-3">
              Questions about your details
            </h2>
            <p className="font-poppins text-sm text-soil/70 leading-relaxed">
              Email{" "}
              <a
                href="mailto:business@avgtraders.com"
                className="text-terracotta font-semibold hover:underline"
              >
                business@avgtraders.com
              </a>{" "}
              or write to AVG Traders, Nashik, Maharashtra, India. We are also
              reachable on{" "}
              <a
                href="tel:+917058875028"
                className="text-terracotta font-semibold hover:underline"
              >
                +91 70588 75028
              </a>
              .
            </p>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
