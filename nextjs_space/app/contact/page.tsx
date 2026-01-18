import Image from "next/image";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
} from "lucide-react";
import { IMAGES, COMPANY_INFO } from "@/lib/constants";
import { ContactForm } from "./_components/contact-form";

export const metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Crew Life at Sea. Visit our Cape Town office or contact us online. We're here to answer your questions about cruise ship careers.",
};

const contactInfo = [
  {
    icon: MapPin,
    title: "Visit Our Office",
    content: [
      COMPANY_INFO.address,
      `${COMPANY_INFO.city}, ${COMPANY_INFO.province} ${COMPANY_INFO.postalCode}`,
      COMPANY_INFO.country,
    ],
  },
  {
    icon: Phone,
    title: "Call Us",
    content: [COMPANY_INFO.phone],
    link: `tel:${COMPANY_INFO.phone}`,
  },
  {
    icon: Mail,
    title: "Email Us",
    content: [COMPANY_INFO.email],
    link: `mailto:${COMPANY_INFO.email}`,
  },
  {
    icon: Clock,
    title: "Business Hours",
    content: ["Monday – Friday: 9am – 5pm", "Saturday: 10am – 3pm", "Sunday: Closed"],
  },
];

const socials = [
  { icon: Facebook, href: "https://www.facebook.com/crewlifeatsea", label: "Facebook" },
  { icon: Instagram, href: "https://www.instagram.com/crewlifeatsea", label: "Instagram" },
  { icon: Linkedin, href: "https://www.linkedin.com/company/crew-life-at-sea", label: "LinkedIn" },
  { icon: Youtube, href: "https://www.youtube.com/@crewlifeatsea", label: "YouTube" },
];

export default function ContactPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-block px-4 py-1.5 bg-teal-500/20 text-teal-300 text-sm font-medium rounded-full mb-4">
              Get In Touch
            </span>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Contact <span className="text-teal-400">Us</span>
            </h1>
            <p className="text-xl text-white/80 leading-relaxed">
              Have questions about cruise ship careers? Our friendly team is here to
              help you start your journey to life at sea.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Information */}
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-8">
                Get in <span className="text-teal-600">Touch</span>
              </h2>
              <div className="space-y-8">
                {contactInfo.map((info) => (
                  <div key={info.title} className="flex items-start gap-4">
                    <div className="w-12 h-12 flex items-center justify-center bg-teal-100 rounded-xl shrink-0">
                      <info.icon className="w-6 h-6 text-teal-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900 mb-1">
                        {info.title}
                      </h3>
                      {info.content.map((line, index) => (
                        <p key={index} className="text-slate-600">
                          {info.link ? (
                            <a
                              href={info.link}
                              className="hover:text-teal-600 transition-colors"
                            >
                              {line}
                            </a>
                          ) : (
                            line
                          )}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Social Links */}
              <div className="mt-12">
                <h3 className="font-semibold text-slate-900 mb-4">Follow Us</h3>
                <div className="flex gap-4">
                  {socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 flex items-center justify-center bg-slate-100 rounded-xl hover:bg-teal-100 hover:text-teal-600 transition-colors"
                      aria-label={social.label}
                    >
                      <social.icon className="w-5 h-5" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Map */}
              <div className="mt-12">
                <div className="aspect-video rounded-2xl overflow-hidden bg-slate-100">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3310.8671481392695!2d18.509234!3d-33.8970833!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1dcc5d8b3b6b9c5d%3A0x4e8e8b8b8b8b8b8b!2s1%20Waterford%20Pl%2C%20Century%20City%2C%20Cape%20Town%2C%207441!5e0!3m2!1sen!2sza!4v1234567890"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <div className="bg-slate-50 rounded-2xl p-8 lg:p-10">
                <h2 className="text-2xl font-bold text-slate-900 mb-2">
                  Send Us a Message
                </h2>
                <p className="text-slate-600 mb-8">
                  Fill out the form below and we&apos;ll get back to you within 24
                  hours.
                </p>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
