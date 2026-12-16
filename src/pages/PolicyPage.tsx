import React from 'react';
import { Mail, MapPin, Phone, ShieldCheck, FileText, RotateCcw, Truck } from 'lucide-react';
import { IMAGES, PageRoute, POLICY_LINKS, SITE_INFO } from '../data/quickshipData';
import { SmartImage } from '../components/BrandMark';

export type PolicySlug =
  | 'privacy-policy'
  | 'terms-and-conditions'
  | 'refund-and-returns-policy'
  | 'shipping-policy';

interface PolicySection {
  heading: string;
  paragraphs: string[];
  bullets?: { label?: string; text: string }[];
}

interface PolicyDoc {
  title: string;
  subtitle: string;
  effectiveDate?: string;
  intro: string;
  sections: PolicySection[];
}

const POLICY_CONTENT: Record<PolicySlug, PolicyDoc> = {
  'privacy-policy': {
    title: 'Privacy Policy',
    subtitle: 'How Quick Ship Enterprises collects, uses, and safeguards your data',
    intro:
      'Welcome to Quick Ship Enterprises. We are committed to protecting your privacy and ensuring that your personal information is handled in a safe and responsible manner. This Privacy Policy outlines how we collect, use, and safeguard your information when you visit our website and use our services.',
    sections: [
      {
        heading: '1. Information We Collect',
        paragraphs: [],
        bullets: [
          {
            label: 'Personal Information',
            text: 'When you place an order or create an account, we collect personal information such as your name, email address, phone number, billing and shipping addresses, and payment information.',
          },
          {
            label: 'Non-Personal Information',
            text: 'We collect non-personal information such as your browser type, operating system, IP address, and browsing behavior on our website.',
          },
          {
            label: 'Cookies and Tracking Technologies',
            text: 'We use cookies and similar tracking technologies to enhance your browsing experience, understand user preferences, and gather statistical data.',
          },
        ],
      },
      {
        heading: '2. How We Use Your Information',
        paragraphs: [],
        bullets: [
          {
            label: 'Order Processing',
            text: 'To process and fulfill your orders, including sending order confirmations, shipping notifications, and customer support.',
          },
          {
            label: 'Account Management',
            text: 'To create and manage your account, enabling you to manage your orders and preferences.',
          },
          {
            label: 'Communication',
            text: 'To send you important updates, newsletters, promotional offers, and other communications related to our services.',
          },
          {
            label: 'Improvement of Services',
            text: 'To analyze and improve our website, products, and services based on user behavior and feedback.',
          },
          {
            label: 'Legal Compliance',
            text: 'To comply with applicable laws, regulations, and legal processes.',
          },
        ],
      },
      {
        heading: '3. Sharing Your Information',
        paragraphs: [
          'We do not sell, trade, or otherwise transfer your personal information to outside parties except in the following circumstances:',
        ],
        bullets: [
          {
            label: 'Service Providers',
            text: 'We may share your information with trusted third-party service providers who assist us in operating our website, conducting business, or servicing you, so long as those parties agree to keep this information confidential.',
          },
          {
            label: 'Legal Requirements',
            text: 'We may disclose your information when required by law or to protect our rights, comply with a judicial proceeding, court order, or legal process.',
          },
          {
            label: 'Business Transfers',
            text: 'In the event of a merger, acquisition, or sale of all or a portion of our assets, your personal information may be transferred to the acquiring company.',
          },
        ],
      },
      {
        heading: '4. Data Security',
        paragraphs: [
          'We implement a variety of security measures to maintain the safety of your personal information. Your information is stored on secure servers and protected by encryption, firewalls, and access controls. However, no method of transmission over the Internet or electronic storage is 100% secure, and we cannot guarantee absolute security.',
        ],
      },
      {
        heading: '5. Your Rights',
        paragraphs: ['You have the right to:'],
        bullets: [
          {
            label: 'Access Your Information',
            text: 'Request access to the personal information we hold about you.',
          },
          {
            label: 'Correct Your Information',
            text: 'Request corrections to any inaccurate or incomplete information.',
          },
          {
            label: 'Delete Your Information',
            text: 'Request the deletion of your personal information, subject to certain legal obligations.',
          },
          {
            label: 'Opt-Out',
            text: 'Opt-out of receiving marketing communications from us by following the unsubscribe link in the emails.',
          },
        ],
      },
      {
        heading: '6. Third-Party Links',
        paragraphs: [
          'Our website may contain links to third-party websites. We are not responsible for the privacy practices or content of these third-party sites. We encourage you to read their privacy policies before providing any personal information.',
        ],
      },
      {
        heading: "7. Children's Privacy",
        paragraphs: [
          'Our website and services are not intended for individuals under the age of 18. We do not knowingly collect personal information from children under 18. If we become aware that we have inadvertently received personal information from a child under 18, we will delete such information from our records.',
        ],
      },
      {
        heading: '8. Changes to This Privacy Policy',
        paragraphs: [
          'We reserve the right to update or modify this Privacy Policy at any time. Any changes will be effective immediately upon posting the revised policy on our website. Your continued use of our website and services after any changes signifies your acceptance of the updated policy.',
        ],
      },
      {
        heading: '9. Contact Us',
        paragraphs: [
          'If you have any questions or concerns about this Privacy Policy or our data practices, please contact us using the details below. Thank you for choosing Quick Ship Enterprises. We value your trust and are committed to protecting your privacy.',
        ],
      },
    ],
  },
  'terms-and-conditions': {
    title: 'Terms and Conditions',
    subtitle: 'Terms governing use of the Quick Ship Enterprises platform and services',
    intro:
      'Welcome to Quick Ship Enterprises. By accessing or using our website and courier services, you agree to be bound by these Terms and Conditions. If you do not agree with these terms, please do not use our website or services.',
    sections: [
      {
        heading: '1. Acceptance of Terms',
        paragraphs: [
          'By registering an account, calculating shipping rates, or booking a shipment on our platform, you confirm that you accept these terms and agree to comply with them.',
        ],
      },
      {
        heading: '2. Services Provided',
        paragraphs: [
          'Quick Ship Enterprises offers courier and shipping services that allow users to ship their products through our platform. Our services include, but are not limited to, shipping rate calculations, package management, and customer support.',
        ],
      },
      {
        heading: '3. User Responsibilities',
        paragraphs: ['When using our website and services, you agree to:'],
        bullets: [
          { text: 'Provide accurate and complete information when creating an account and placing orders.' },
          { text: 'Ensure that the items being shipped comply with all applicable laws and regulations.' },
          { text: 'Not use our services for any illegal or unauthorized purposes.' },
          { text: 'Refrain from disrupting or interfering with our website or services in any way.' },
        ],
      },
      {
        heading: '4. Shipping Rates and Payments',
        paragraphs: [
          'Shipping rates are calculated based on the information provided by the user, including pickup and delivery pincode, package type, weight, box size, and payment mode.',
          'All payments for shipping services must be made in advance through the payment methods provided on our website.',
          'Rates and fees are subject to change without prior notice. The applicable rates will be displayed at the time of the transaction.',
        ],
      },
      {
        heading: '5. Liability and Limitations',
        paragraphs: [
          'Quick Ship Enterprises is not liable for any loss, damage, or delay of shipments caused by circumstances beyond our control, including but not limited to natural disasters, customs delays, or transportation issues.',
          'We do not accept liability for prohibited items, perishable goods, or items of extraordinary value unless explicitly agreed upon in writing.',
          'Our liability for any shipment is limited to the amount specified in our insurance policy, if applicable.',
        ],
      },
      {
        heading: '6. Prohibited Items',
        paragraphs: [
          'Users must not ship any items that are prohibited by law or by our shipping partners. Prohibited items include, but are not limited to, hazardous materials, weapons, illegal substances, and perishable goods. A full list of prohibited items can be provided upon request.',
        ],
      },
      {
        heading: '7. Privacy and Data Protection',
        paragraphs: [
          'Your privacy is important to us. Please review our Privacy Policy to understand how we collect, use, and protect your personal information.',
        ],
      },
      {
        heading: '8. Changes to Terms and Conditions',
        paragraphs: [
          'We reserve the right to update or modify these Terms and Conditions at any time without prior notice. Any changes will be effective immediately upon posting the revised terms on our website. Your continued use of our website and services after any changes signifies your acceptance of the updated terms.',
        ],
      },
      {
        heading: '9. Governing Law',
        paragraphs: [
          'These Terms and Conditions are governed by and construed in accordance with the laws of India, without regard to its conflict of law principles. Any disputes arising out of or related to these terms will be subject to the exclusive jurisdiction of the courts located in India.',
        ],
      },
      {
        heading: '10. Contact Information',
        paragraphs: [
          'Thank you for choosing Quick Ship Enterprises. We look forward to serving you with our reliable and efficient shipping services.',
        ],
      },
    ],
  },
  'refund-and-returns-policy': {
    title: 'Refund and Returns Policy',
    subtitle: 'Eligibility, Return Authorization process, and refund timelines',
    intro:
      'At Quick Ship Enterprises, we value your trust and are committed to providing you with the best possible shipping experience. Please review our Return and Refund Policy carefully.',
    sections: [
      {
        heading: '1. Eligibility for Returns',
        paragraphs: [],
        bullets: [
          {
            label: 'Damaged Shipments',
            text: 'If your shipment arrives damaged or with visible signs of tampering, you are eligible to initiate a return request within 7 days of delivery.',
          },
          {
            label: 'Incorrect Shipments',
            text: 'If you receive an incorrect shipment, such as a wrong item or delivery to the wrong address, please contact us within 7 days of delivery to arrange a return.',
          },
          {
            label: 'Service Issues',
            text: 'If there is an issue with the shipping service provided, such as delayed delivery or lost packages, please reach out to our customer service team for resolution.',
          },
        ],
      },
      {
        heading: '2. Return Process',
        paragraphs: [],
        bullets: [
          {
            label: 'Initiate a Return',
            text: 'To initiate a return, please contact our customer service team at 7697414880 or support@quickshipenterprises.com with your order details and the reason for the return.',
          },
          {
            label: 'Return Authorization',
            text: 'Once your return request is approved, you will receive a Return Authorization (RA) number and instructions on how to proceed with the return.',
          },
          {
            label: 'Packaging and Shipping',
            text: 'Ensure that the item is securely packaged and includes the RA number on the package. Ship the item to the address provided by our customer service team.',
          },
          {
            label: 'Inspection and Processing',
            text: 'Upon receipt of the returned item, our team will inspect the shipment to verify the condition and reason for return. If approved, we will process the refund or arrange for a replacement shipment.',
          },
        ],
      },
      {
        heading: '3. Return Shipping Costs',
        paragraphs: [],
        bullets: [
          {
            text: 'For returns due to damaged or incorrect shipments, Quick Ship Enterprises will cover the return shipping costs.',
          },
          {
            text: 'For returns due to other reasons, the customer is responsible for the return shipping costs.',
          },
        ],
      },
      {
        heading: '4. Refund Policy with Timeframe',
        paragraphs: [],
        bullets: [
          {
            label: 'Damaged or Incorrect Shipments',
            text: 'If your return is approved due to a damaged or incorrect shipment, you are eligible for a full refund of the shipping cost and any additional charges incurred.',
          },
          {
            label: 'Service Issues',
            text: 'If a service issue, such as a delayed delivery or lost package, is verified, you may be eligible for a full or partial refund based on the specific circumstances.',
          },
          {
            label: 'Refund Request & Approval',
            text: 'Contact our customer service team at 7697414880 or support@quickshipenterprises.com with your order details. Once approved, you will receive a confirmation email detailing the refund amount and processing time.',
          },
          {
            label: 'Processing Time',
            text: 'Refunds will be processed within 7-10 business days of approval and will be credited back to the original payment method used for the transaction.',
          },
        ],
      },
      {
        heading: '5. Non-Refundable Situations',
        paragraphs: [],
        bullets: [
          { text: 'Shipments returned without a valid Return Authorization (RA) number.' },
          { text: 'Returns initiated beyond the 7-day window for damaged or incorrect shipments.' },
          { text: 'Any additional charges or fees not related to the original shipping cost.' },
        ],
      },
      {
        heading: '6. Service Offering and Pricing (Within City)',
        paragraphs: [
          'Standard Delivery Service (Within City): Our Standard Delivery Service ensures that your parcels are delivered within 3-5 business days. We utilize a network of reliable carriers to guarantee prompt and secure delivery. Price: ₹180 per shipment (up to 5 kg) (Within city).',
        ],
        bullets: [
          { label: '1. Select Service', text: 'Choose the “Standard Delivery Service” option from our list of available services.' },
          { label: '2. Enter Shipping Details', text: 'Provide the necessary shipping information, including pickup and delivery addresses.' },
          { label: '3. Calculate Shipping Cost', text: 'The total shipping cost will be calculated based on the service selected and the weight of the package.' },
          { label: '4. Payment & Order Confirmation', text: 'Proceed to payment and receive an order confirmation email with the details of your shipment and estimated delivery date.' },
        ],
      },
    ],
  },
  'shipping-policy': {
    title: 'Shipping Policy',
    subtitle: 'Delivery timelines, service tiers, and shipment handling guidelines',
    effectiveDate: '04/07/2024',
    intro:
      'Welcome to Quick Ship Enterprises! We are dedicated to providing a seamless and efficient shipping experience for e-commerce companies. Our extensive network of carriers and cutting-edge technology ensures that your parcels reach their destinations swiftly, securely, and affordably. Please read our shipping policy to understand how we manage your shipments.',
    sections: [
      {
        heading: '1. Shipping Services',
        paragraphs: ['We offer a range of shipping services to meet the diverse needs of our clients:'],
        bullets: [
          {
            label: 'Standard Delivery Service',
            text: 'Delivery Time: 3-5 business days · Price: ₹500 per shipment (up to 5 kg).',
          },
          {
            label: 'Express Delivery Service',
            text: 'Delivery Time: 1-2 business days · Price: ₹800 per shipment (up to 5 kg).',
          },
          {
            label: 'Same Day Delivery Service',
            text: 'Delivery Time: Same day delivery for orders placed before 12 PM · Price: ₹1200 per shipment (up to 5 kg).',
          },
        ],
      },
      {
        heading: '2. Shipping Process',
        paragraphs: [],
        bullets: [
          {
            label: '1. Order Placement',
            text: 'Select the desired shipping service during checkout, enter pickup and delivery addresses, and review the calculated shipping cost based on service and package weight.',
          },
          {
            label: '2. Order Confirmation',
            text: 'Upon placing your order, you will receive a confirmation email with the details of your shipment, including the estimated delivery date.',
          },
          {
            label: '3. Packaging and Handling',
            text: 'Our team ensures that all parcels are securely packaged to prevent damage during transit. Orders are processed and shipped on business days (Monday to Friday), excluding public holidays.',
          },
        ],
      },
      {
        heading: '3. Shipping Restrictions',
        paragraphs: [
          'We ship to locations across India and internationally where active service lanes are supported. Certain remote areas may have limited delivery options and longer delivery times.',
        ],
      },
      {
        heading: '4. Shipping Delays',
        paragraphs: [
          'While we strive to meet our delivery timelines, there may be instances where delays occur due to unforeseen circumstances such as weather conditions, carrier issues, or other factors beyond our control. We will notify you promptly if there are any significant delays with your shipment.',
        ],
      },
      {
        heading: '5. Lost or Damaged Shipments',
        paragraphs: [],
        bullets: [
          {
            label: 'Lost Shipments',
            text: 'If your shipment is lost during transit, please contact our customer service team immediately. We will investigate the issue and work towards a resolution, which may include a replacement shipment or a full refund.',
          },
          {
            label: 'Damaged Shipments',
            text: 'If your shipment arrives damaged, please notify us within 7 days of delivery. We will arrange for a return and either issue a refund or send a replacement shipment as per our return policy.',
          },
        ],
      },
      {
        heading: '6. Changes to the Shipping Policy',
        paragraphs: [
          'Quick Ship Enterprises reserves the right to update or modify this shipping policy at any time. Any changes will be reflected on this page, and it is your responsibility to review the policy periodically for updates.',
        ],
      },
    ],
  },
};

interface PolicyPageProps {
  slug: PolicySlug;
  onNavigate: (route: PageRoute) => void;
}

export function PolicyPage({ slug, onNavigate }: PolicyPageProps) {
  const doc = POLICY_CONTENT[slug];

  const renderIcon = () => {
    switch (slug) {
      case 'privacy-policy':
        return <ShieldCheck className="h-6 w-6" />;
      case 'terms-and-conditions':
        return <FileText className="h-6 w-6" />;
      case 'refund-and-returns-policy':
        return <RotateCcw className="h-6 w-6" />;
      case 'shipping-policy':
        return <Truck className="h-6 w-6" />;
    }
  };

  const heroImage =
    slug === 'refund-and-returns-policy'
      ? IMAGES.reverseLogistics
      : slug === 'shipping-policy'
      ? IMAGES.expressTruck
      : IMAGES.heroLegal;

  return (
    <div>
      {/* Header Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-[#F7F4FF] to-[#EDE9FE] border-b border-violet-100">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold text-violet-700">
                <button
                  type="button"
                  onClick={() => onNavigate('/')}
                  className="hover:underline cursor-pointer"
                >
                  Home
                </button>
                <span aria-hidden="true">/</span>
                <span>{doc.title}</span>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-violet-700 text-white shadow-sm">
                  {renderIcon()}
                </div>
                <div className="space-y-1.5">
                  <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#1E0B3B]">
                    {doc.title}
                  </h1>
                  <p className="text-sm sm:text-base text-slate-600">{doc.subtitle}</p>
                  {doc.effectiveDate && (
                    <p className="text-xs font-mono font-semibold text-violet-700 tabular-nums">
                      Effective Date: {doc.effectiveDate}
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-violet-200 shadow-lg shadow-violet-950/10 aspect-[16/10] bg-white">
                <SmartImage
                  src={heroImage}
                  alt={doc.title}
                  fallbackLabel={doc.title}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Policy Document Body */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-[#F7F4FF]/50">
        <div className="mx-auto max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Sidebar Quick Switcher */}
          <aside className="lg:col-span-4 space-y-4 lg:sticky lg:top-28">
            <div className="rounded-2xl border border-violet-100 bg-white p-5 space-y-2">
              <h2 className="font-display text-sm font-bold text-[#1E0B3B] mb-2">
                Quick Links &amp; Policies
              </h2>
              {POLICY_LINKS.map((link) => {
                const active = link.to === `/${slug}`;
                return (
                  <button
                    key={link.to}
                    type="button"
                    onClick={() => onNavigate(link.to)}
                    className={`w-full text-left rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-violet-700 text-white font-semibold'
                        : 'text-slate-700 hover:bg-violet-50 hover:text-violet-800'
                    }`}
                  >
                    {link.label}
                  </button>
                );
              })}
            </div>

            <div className="rounded-2xl border border-violet-100 bg-white p-5 space-y-3">
              <h3 className="font-display text-sm font-bold text-[#1E0B3B]">
                Customer Support
              </h3>
              <div className="space-y-2.5 text-xs text-slate-600">
                <a
                  href={`tel:${SITE_INFO.phone}`}
                  className="flex items-center gap-2 font-semibold text-violet-800 hover:underline tabular-nums"
                >
                  <Phone className="h-3.5 w-3.5 text-violet-700 shrink-0" />
                  <span>{SITE_INFO.phone}</span>
                </a>
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="flex items-center gap-2 font-semibold text-violet-800 hover:underline break-all"
                >
                  <Mail className="h-3.5 w-3.5 text-violet-700 shrink-0" />
                  <span>{SITE_INFO.email}</span>
                </a>
                <div className="flex items-start gap-2">
                  <MapPin className="h-3.5 w-3.5 text-violet-700 shrink-0 mt-0.5" />
                  <span>{SITE_INFO.contactAddressLine2}</span>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Legal Content */}
          <article className="lg:col-span-8 rounded-2xl border border-violet-100 bg-white p-6 sm:p-8 space-y-8">
            <p className="text-base leading-relaxed text-slate-700 border-b border-violet-100 pb-6">
              {doc.intro}
            </p>

            {doc.sections.map((section) => (
              <div key={section.heading} className="space-y-3">
                <h2 className="font-display text-xl font-bold text-[#1E0B3B]">
                  {section.heading}
                </h2>
                {section.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-sm sm:text-base leading-relaxed text-slate-600">
                    {p}
                  </p>
                ))}
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="space-y-2.5 pt-1">
                    {section.bullets.map((b, idx) => (
                      <li
                        key={idx}
                        className="rounded-xl bg-[#F7F4FF] border border-violet-100 p-4 text-sm leading-relaxed text-slate-700"
                      >
                        {b.label && (
                          <strong className="font-display text-[#1E0B3B] mr-1.5">
                            {b.label}:
                          </strong>
                        )}
                        <span>{b.text}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}

            {/* Standard Contact Footer Box */}
            <div className="rounded-xl bg-[#240E4A] p-6 text-white space-y-2">
              <div className="font-display text-base font-bold">
                {SITE_INFO.brandName}
              </div>
              <p className="text-xs text-violet-200">
                Email: {SITE_INFO.email} · Phone: {SITE_INFO.phone}
              </p>
              <p className="text-xs text-violet-200">
                Address: {SITE_INFO.contactAddressLine2}
              </p>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
