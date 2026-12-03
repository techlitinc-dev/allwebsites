import { Facebook, Instagram, Linkedin, Twitter, Youtube, type LucideIcon } from 'lucide-react';

export interface SocialLink {
  icon: LucideIcon;
  label: string;
  href: string;
}

/** External social profiles for the D.D. DHONGADEpatil Group. Update these with the official handles. */
export const socialLinks: SocialLink[] = [
  { icon: Instagram, label: 'Instagram', href: 'https://www.instagram.com/dddhongadepatil/' },
  { icon: Facebook, label: 'Facebook', href: 'https://www.facebook.com/dddhongadepatil/' },
  { icon: Youtube, label: 'YouTube', href: 'https://www.youtube.com/@dddhongadepatil' },
  { icon: Twitter, label: 'Twitter', href: 'https://twitter.com/dddhongadepatil' },
  { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/company/dddhongadepatil/' },
];
