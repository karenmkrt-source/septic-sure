import { Mail, MapPin, Phone } from "lucide-react";
import { contact } from "@/data/siteContent";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { ContactForm } from "./ContactForm";

export function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-24 bg-white py-16 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Get in Touch"
          title="We're Here to Help"
          description="Questions about usage, orders, or bulk supply for a society, hotel or institution — reach out any time."
        />

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div className="space-y-5 rounded-3xl border border-navy-100 bg-navy-50/40 p-6">
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 flex-shrink-0 text-aqua-700" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-navy-900">Customer Care</p>
                  <p className="text-sm text-navy-600">{contact.customerCarePhone}</p>
                  <p className="text-xs text-navy-500">{contact.supportHours}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 flex-shrink-0 text-aqua-700" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-navy-900">Email</p>
                  <a
                    href={`mailto:${contact.customerCareEmail}`}
                    className="text-sm text-navy-600 hover:text-aqua-700"
                  >
                    {contact.customerCareEmail}
                  </a>
                  <p className="text-xs text-navy-500">
                    Business enquiries:{" "}
                    <a href={`mailto:${contact.businessEmail}`} className="hover:text-aqua-700">
                      {contact.businessEmail}
                    </a>
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 flex-shrink-0 text-aqua-700" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-navy-900">Registered Address</p>
                  <p className="text-sm text-navy-600">
                    {contact.registeredAddress.line1}, {contact.registeredAddress.line2}
                    <br />
                    {contact.registeredAddress.city}, {contact.registeredAddress.state}{" "}
                    {contact.registeredAddress.pincode}
                  </p>
                </div>
              </div>
              <WhatsAppButton className="w-full justify-center" />
            </div>
          </div>

          <div className="lg:col-span-3">
            <ContactForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
