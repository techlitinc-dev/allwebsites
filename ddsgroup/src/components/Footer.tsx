import { Mail, MapPin, Phone } from 'lucide-react';
import { ventures } from '@/data/ventures';
import { socialLinks } from '@/data/socials';
import { useStore } from '@/store/StoreContext';
import VentureLogo from './VentureLogo';
import { assetUrl } from '@/lib/utils';

export default function Footer() {
  const { navigate } = useStore();
  const linkCls = 'group relative w-fit text-sm text-white/60 transition-colors hover:text-[#F5A623]';
  const externalLinkCls =
    'flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/60 transition-all duration-300 hover:-translate-y-1 hover:border-[#F5A623] hover:text-[#F5A623] hover:shadow-[0_0_16px_rgba(245,166,35,0.35)]';

  return (
    <footer className="relative border-t border-white/10 bg-[#00182e]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="mb-5 flex items-center gap-3">
            <VentureLogo logo={assetUrl('/images/logos/main_group_logo.jpg')} monogram="DD" accent="#F5A623" size={64} alt="D.D. DHONGADEpatil Group" />
            <div className="leading-tight">
              <p className="font-display text-base font-bold text-white">D.D. DHONGADE<span className="text-[#F5A623]">patil</span></p>
              <p className="text-[9px] uppercase tracking-[0.3em] text-white/50">Group of Companies</p>
            </div>
          </div>
          <p className="mb-6 text-sm leading-relaxed text-white/55">
            Health + Wealth + Happiness = DD's ProfitPlus. Thirteen ventures, one vision — empowering individuals, families and entrepreneurs across India.
          </p>
          <div className="flex gap-3">
            {socialLinks.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target="_blank"
                rel="noopener noreferrer"
                className={externalLinkCls}
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="mb-5 font-accent text-xs font-semibold uppercase tracking-[0.25em] text-[#F5A623]">Quick Links</h4>
          <ul className="space-y-3">
            {([
              ['About Us', { name: 'about' }], ['Our Founder', { name: 'founder' }], ['Products & Courses', { name: 'products' }],
              ['Media Gallery', { name: 'gallery' }], ['Contact & Mentorship', { name: 'contact' }], ['Blog', { name: 'blog' }],
              ['Careers', { name: 'careers' }], ['Testimonials', { name: 'testimonials' }],
            ] as const).map(([label, r]) => (
              <li key={label}>
                <button onClick={() => navigate(r as never)} className={linkCls}>
                  {label}
                  <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-[#F5A623] transition-all duration-300 group-hover:w-full" />
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-5 font-accent text-xs font-semibold uppercase tracking-[0.25em] text-[#F5A623]">Our Ventures</h4>
          <ul className="space-y-2.5">
            {ventures.map((v) => (
              <li key={v.slug}>
                <button onClick={() => navigate({ name: 'venture', slug: v.slug })} className={linkCls}>
                  <span className="mr-2 inline-block h-1 w-1 rounded-full align-middle" style={{ background: v.accent }} />
                  {v.name}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-5 font-accent text-xs font-semibold uppercase tracking-[0.25em] text-[#F5A623]">Contact</h4>
          <ul className="space-y-4 text-sm text-white/60">
            <li className="flex gap-3"><MapPin size={16} className="mt-0.5 shrink-0 text-[#F5A623]" /> DD House, Mumbai Naka,<br />Nashik, Maharashtra 422001</li>
            <li className="flex items-center gap-3"><Phone size={16} className="shrink-0 text-[#F5A623]" /> <a href="tel:+919822000000" className="transition-colors hover:text-[#F5A623]">+91 98220 00000</a></li>
            <li className="flex items-center gap-3"><Mail size={16} className="shrink-0 text-[#F5A623]" /> <a href="mailto:hello@dddhongadepatil.in" className="transition-colors hover:text-[#F5A623]">hello@dddhongadepatil.in</a></li>
          </ul>
          <div className="mt-6 overflow-hidden rounded-xl border border-white/10">
            <div className="flex h-28 items-center justify-center bg-[#092340] text-xs text-white/40">
              <MapPin size={14} className="mr-2 text-[#F5A623]" /> Nashik, Maharashtra — Map Placeholder
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 text-xs text-white/40 sm:flex-row sm:px-6">
          <p>© 2026 D.D. DHONGADEpatil Group of Companies. All rights reserved.</p>
          <div className="flex gap-5">
            <button onClick={() => navigate({ name: 'privacy' })} className="transition-colors hover:text-[#F5A623]">Privacy Policy</button>
            <button onClick={() => navigate({ name: 'terms' })} className="transition-colors hover:text-[#F5A623]">Terms of Use</button>
            <span className="text-white/30">Made with ♥ in Nashik</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
