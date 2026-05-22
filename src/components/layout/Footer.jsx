import { Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon, TwitterIcon } from '../ui/BrandIcons';
import { SOCIAL_LINKS } from '../../utils/constants';

/**
 * Footer — Minimal footer with attribution, copyright, and social links.
 */
export default function Footer() {
  const socials = [
    { icon: GithubIcon, href: SOCIAL_LINKS.github, label: 'GitHub' },
    { icon: LinkedinIcon, href: SOCIAL_LINKS.linkedin, label: 'LinkedIn' },
    { icon: TwitterIcon, href: SOCIAL_LINKS.twitter, label: 'Twitter' },
    { icon: Mail, href: SOCIAL_LINKS.email, label: 'Email' },
  ];

  return (
    <footer className="relative border-t border-white/[0.06]">
      {/* Gradient top border accent */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-violet-500/50 to-transparent" />

      <div className="container-custom px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Attribution */}
          <p className="text-white/40 text-sm">
            Designed & built with{' '}
            <span className="text-red-400">♥</span> by Alex Chen
          </p>

          {/* Copyright */}
          <p className="text-white/30 text-sm">© 2025 All rights reserved.</p>

          {/* Social icons */}
          <div className="flex items-center gap-4">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/40 hover:text-violet-400 hover:scale-110 transition-all duration-200"
                aria-label={label}
              >
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
