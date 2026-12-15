import FadeUp from "@/components/ui/FadeUp";
import RevealText from "@/components/ui/RevealText";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { waLink } from "@/lib/whatsapp";

type Registration = {
  name: string;
  issuer: string;
  number: string;
  status: string;
  verifyUrl: string;
  verifyLabel: string;
  note?: string;
};

// Numbers are published deliberately: every one is checkable on an official
// government portal, which is what makes them worth anything to a buyer.
// Scans are NOT published — see the note at the foot of this section.
const registrations: Registration[] = [
  {
    name: "APEDA RCMC",
    issuer: "Agricultural & Processed Food Products Export Development Authority",
    number: "184816",
    status: "Registered exporter",
    verifyUrl: "https://apeda.gov.in/",
    verifyLabel: "Check on APEDA",
    note: "Six-digit legacy format, issued before APEDA's migration to the DGFT system.",
  },
  {
    name: "Import Export Code (IEC)",
    issuer: "Directorate General of Foreign Trade",
    number: "3108000438",
    status: "Active",
    verifyUrl: "https://www.dgft.gov.in/CP/?opt=view-any-iec",
    verifyLabel: "Verify on DGFT",
  },
  {
    name: "GST Registration",
    issuer: "Goods and Services Tax Network",
    number: "27AKRPG7273L2ZE",
    status: "Regular taxpayer",
    verifyUrl: "https://services.gst.gov.in/services/searchtp",
    verifyLabel: "Search GST taxpayer",
  },
  {
    name: "Udyam Registration",
    issuer: "Ministry of Micro, Small & Medium Enterprises",
    number: "UDYAM-MH-23-0121517",
    status: "Registered MSME",
    verifyUrl: "https://udyamregistration.gov.in/Udyam_Verify.aspx",
    verifyLabel: "Verify Udyam",
  },
  {
    name: "FSSAI",
    issuer: "Food Safety and Standards Authority of India",
    number: "Verified — number shared on request",
    status: "Licensed",
    verifyUrl: "https://foscos.fssai.gov.in/",
    verifyLabel: "Open FoSCoS portal",
  },
];

export default function Certificates() {
  return (
    <section className="pt-32 lg:pt-44 pb-24 lg:pb-32 bg-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="max-w-3xl mb-14 lg:mb-20">
          <FadeUp>
            <p className="font-fraunces text-base sm:text-lg tracking-[0.2em] uppercase text-terracotta mb-6">
              Verify Us
            </p>
          </FadeUp>
          <RevealText
            as="h1"
            className="font-poppins font-bold text-3xl sm:text-4xl lg:text-5xl text-soil leading-tight"
            delay={0.1}
          >
            Check who you&apos;re dealing with, before you deal.
          </RevealText>
          <FadeUp delay={0.25}>
            <p className="mt-5 text-soil/65 font-poppins text-base leading-relaxed">
              Every registration below can be checked independently on the issuing authority&apos;s own
              website. We&apos;d rather you confirm us there than take our word for it — that is the
              point of publishing these at all.
            </p>
          </FadeUp>
        </div>

        {/* Registration cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {registrations.map((reg, i) => (
            <FadeUp key={reg.name} delay={i * 0.07}>
              <article className="h-full flex flex-col rounded-2xl border border-sand bg-white/40 p-6 transition-colors duration-300 hover:border-terracotta/40">
                <div className="flex items-start justify-between gap-3 mb-4">
                  <h2 className="font-poppins font-bold text-soil text-base leading-snug">
                    {reg.name}
                  </h2>
                  <span className="shrink-0 inline-flex items-center px-2.5 py-1 rounded-full bg-olive/10 text-olive text-[11px] font-poppins font-semibold tracking-wide">
                    {reg.status}
                  </span>
                </div>

                <p className="font-poppins text-xs text-soil/50 leading-relaxed mb-4">
                  {reg.issuer}
                </p>

                <div className="rounded-xl bg-sand/30 border border-sand/70 px-4 py-3 mb-4">
                  <div className="font-poppins text-[10px] uppercase tracking-widest text-soil/40 mb-1">
                    Registration number
                  </div>
                  <div className="font-poppins font-semibold text-soil text-sm break-all select-all">
                    {reg.number}
                  </div>
                </div>

                {reg.note && (
                  <p className="font-poppins text-xs text-soil/45 leading-relaxed mb-4">
                    {reg.note}
                  </p>
                )}

                <a
                  href={reg.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex items-center gap-1.5 font-poppins text-xs font-semibold text-terracotta hover:text-maroon transition-colors"
                >
                  {reg.verifyLabel}
                  <span aria-hidden="true">↗</span>
                </a>
              </article>
            </FadeUp>
          ))}
        </div>

        {/* Fraud-safety note */}
        <FadeUp delay={0.1}>
          <div className="mt-12 lg:mt-16 rounded-2xl border-l-4 border-maroon bg-maroon/5 px-6 py-6 lg:px-8 lg:py-7 max-w-4xl">
            <h3 className="font-poppins font-bold text-soil text-sm mb-3">
              Before you send money — to us or to anyone
            </h3>
            <ul className="flex flex-col gap-2.5 font-poppins text-sm text-soil/70 leading-relaxed">
              <li className="flex gap-3">
                <span className="text-maroon shrink-0">1.</span>
                <span>
                  Check the legal name and registration number on the government portal yourself,
                  using the links above — not on a document someone emails you.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-maroon shrink-0">2.</span>
                <span>
                  Confirm the bank beneficiary name matches the registered legal name,{" "}
                  <strong className="text-soil font-semibold">Atul Vilas Gade</strong>. We will never
                  ask you to pay a differently-named account.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-maroon shrink-0">3.</span>
                <span>
                  If bank details arrive by email and look changed, stop and call us on the number
                  listed on this site before transferring anything.
                </span>
              </li>
            </ul>
            <p className="mt-5 font-poppins text-xs text-soil/50 leading-relaxed">
              We deliberately do not publish scanned certificates. Scans get copied and reused by
              people impersonating genuine exporters, and a scan proves far less than a check on the
              issuing authority&apos;s own site. Controlled copies are available to buyers on request.
            </p>
          </div>
        </FadeUp>

        {/* CTA */}
        <FadeUp delay={0.15}>
          <div className="mt-12 flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <a
              href={waLink(
                "Hi AVG Traders, I'd like controlled copies of your export registrations for buyer verification.\n\nCompany: \nCountry: "
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-6 py-4 rounded-full bg-[#25D366] hover:bg-[#1EBE5A] text-white font-poppins font-semibold text-sm tracking-wide shadow-md shadow-soil/10 transition-all duration-300 hover:-translate-y-0.5"
            >
              <WhatsAppIcon className="w-5 h-5" />
              Request controlled copies
            </a>
            <p className="font-poppins text-xs text-soil/45 max-w-sm leading-relaxed">
              Shared with buyers after a short identity check, so our documents aren&apos;t misused.
            </p>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
