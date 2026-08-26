import Link from "next/link";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Youtube } from "lucide-react";
import {
  brand,
  contact,
  footerLinks,
  socialLinks,
} from "@/data/siteContent";
import { Container } from "@/components/ui/Container";

const socialItems = [
  { key: "instagram", href: socialLinks.instagram, icon: Instagram, label: "Instagram" },
  { key: "facebook", href: socialLinks.facebook, icon: Facebook, label: "Facebook" },
  { key: "youtube", href: socialLinks.youtube, icon: Youtube, label: "YouTube" },
  { key: "linkedin", href: socialLinks.linkedin, icon: Linkedin, label: "LinkedIn" },
].filter((item) => !item.href.startsWith("["));

export function Footer() {
  return (
    <footer className="border-t border-navy-100 bg-navy-950 text-navy-100">
      <Container className="py-12 sm:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <span className="text-xl font-extrabold tracking-tight text-white">
              SEPTIC<span className="text-aqua-400">SURE</span>
            </span>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-navy-300">
              {brand.shortDescription}
            </p>
            {socialItems.length > 0 && (
              <div className="mt-5 flex gap-3">
                {socialItems.map(({ key, href, icon: SocialIcon, label }) => (
                  <a
                    key={key}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-navy-900 text-navy-200 transition-colors hover:bg-aqua-600 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua-500"
                  >
                    <SocialIcon className="h-4 w-4" aria-hidden="true" />
                  </a>
                ))}
              </div>
            )}
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-white">
              Explore
            </h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-navy-300 transition-colors hover:text-aqua-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua-500"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-white">
              Policies
            </h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-navy-300 transition-colors hover:text-aqua-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua-500"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-white">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-navy-300">
              <li className="flex items-start gap-2">
                <Phone className="mt-0.5 h-4 w-4 flex-shrink-0 text-aqua-400" aria-hidden="true" />
                <span>{contact.customerCarePhone}</span>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="mt-0.5 h-4 w-4 flex-shrink-0 text-aqua-400" aria-hidden="true" />
                <a href={`mailto:${contact.customerCareEmail}`} className="hover:text-aqua-300">
                  {contact.customerCareEmail}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-aqua-400" aria-hidden="true" />
                <span>
                  {contact.registeredAddress.line1}, {contact.registeredAddress.city},{" "}
                  {contact.registeredAddress.state} {contact.registeredAddress.pincode}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-navy-800 pt-8 text-xs text-navy-400 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {brand.name}. All rights reserved.
          </p>
          <p className="font-semibold text-navy-300">{brand.madeInIndiaLabel}</p>
        </div>
      </Container>
    </footer>
  );
}
