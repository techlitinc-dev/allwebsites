import { ArrowLeft, Shield, FileText } from 'lucide-react';
import { useStore } from '@/store/StoreContext';
import { Reveal } from '@/components/ui-primitives';

function LegalShell({
  title,
  icon: Icon,
  children,
}: {
  title: string;
  icon: React.ElementType;
  children: React.ReactNode;
}) {
  const { navigate } = useStore();
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#00182e] via-[#0b2d50] to-[#00182e] pb-24 pt-32">
      <div className="pointer-events-none absolute -left-32 top-0 h-[420px] w-[420px] rounded-full bg-[#F5A623]/10 blur-[140px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-[360px] w-[360px] rounded-full bg-[#af915f]/10 blur-[120px]" />

      <div className="relative mx-auto max-w-3xl px-4 sm:px-6">
        <button
          onClick={() => navigate({ name: 'home' })}
          className="group mb-10 inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-[#F5A623]"
        >
          <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" /> Back to Home
        </button>

        <Reveal>
          <div className="mb-8 flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#F5A623]/30 bg-[#F5A623]/10">
              <Icon size={26} className="text-[#F5A623]" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#F5A623]">Legal</p>
              <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">{title}</h1>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 text-white/75 shadow-[0_0_60px_rgba(0,0,0,0.2)] backdrop-blur-sm sm:p-10">
            {children}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function PrivacyPolicy() {
  return (
    <LegalShell title="Privacy Policy" icon={Shield}>
      <div className="space-y-6 leading-relaxed">
        <p>
          D.D. DHONGADEpatil Group of Companies ("we", "us", "our") respects your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.
        </p>

        <div>
          <h3 className="mb-2 font-display text-lg font-semibold text-[#F5A623]">Information We Collect</h3>
          <p>We may collect personal information such as your name, email address, phone number, billing/shipping address, and payment details when you purchase products, enroll in courses, or sign up for newsletters.</p>
        </div>

        <div>
          <h3 className="mb-2 font-display text-lg font-semibold text-[#F5A623]">How We Use Your Information</h3>
          <ul className="list-disc space-y-1 pl-5">
            <li>To process orders, enrollments, and payments.</li>
            <li>To communicate updates, offers, and service-related notices.</li>
            <li>To improve our website, products, and educational content.</li>
            <li>To comply with legal obligations and protect our rights.</li>
          </ul>
        </div>

        <div>
          <h3 className="mb-2 font-display text-lg font-semibold text-[#F5A623]">Cookies & Tracking</h3>
          <p>We use cookies and similar technologies to enhance user experience, analyze site traffic, and understand user behavior. You can control cookies through your browser settings.</p>
        </div>

        <div>
          <h3 className="mb-2 font-display text-lg font-semibold text-[#F5A623]">Data Sharing</h3>
          <p>We do not sell your personal information. We may share data with trusted service providers (payment gateways, email services, analytics partners) who assist us in operating the website and serving you.</p>
        </div>

        <div>
          <h3 className="mb-2 font-display text-lg font-semibold text-[#F5A623]">Your Rights</h3>
          <p>You may request access to, correction of, or deletion of your personal data by contacting us at <span className="text-[#F5A623]">hello@dddhongadepatil.in</span>.</p>
        </div>

        <p className="text-sm text-white/50">Last updated: August 2026</p>
      </div>
    </LegalShell>
  );
}

export function TermsOfUse() {
  return (
    <LegalShell title="Terms of Use" icon={FileText}>
      <div className="space-y-6 leading-relaxed">
        <p>
          Welcome to the D.D. DHONGADEpatil Group website. By accessing or using this website, you agree to be bound by these Terms of Use. If you do not agree, please do not use the site.
        </p>

        <div>
          <h3 className="mb-2 font-display text-lg font-semibold text-[#F5A623]">Use of the Website</h3>
          <p>You agree to use this website only for lawful purposes and in a manner that does not infringe the rights of others or restrict their use and enjoyment of the site.</p>
        </div>

        <div>
          <h3 className="mb-2 font-display text-lg font-semibold text-[#F5A623]">Intellectual Property</h3>
          <p>All content on this website — including logos, text, graphics, images, course materials, and software — is the property of D.D. DHONGADEpatil Group or its licensors and is protected by copyright and trademark laws.</p>
        </div>

        <div>
          <h3 className="mb-2 font-display text-lg font-semibold text-[#F5A623]">Products, Courses & Payments</h3>
          <p>All prices are listed in Indian Rupees (₹) unless stated otherwise. Course access and product purchases are subject to availability and our refund policy. Investment education is for informational purposes only and does not constitute financial advice.</p>
        </div>

        <div>
          <h3 className="mb-2 font-display text-lg font-semibold text-[#F5A623]">Limitation of Liability</h3>
          <p>We strive to keep information accurate and up to date, but we do not guarantee completeness or reliability. D.D. DHONGADEpatil Group shall not be liable for any indirect, incidental, or consequential damages arising from your use of the site.</p>
        </div>

        <div>
          <h3 className="mb-2 font-display text-lg font-semibold text-[#F5A623]">Governing Law</h3>
          <p>These terms are governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of the courts in Nashik, Maharashtra.</p>
        </div>

        <p className="text-sm text-white/50">Last updated: August 2026</p>
      </div>
    </LegalShell>
  );
}
