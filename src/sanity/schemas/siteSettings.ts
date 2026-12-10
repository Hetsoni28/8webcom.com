import { defineArrayMember, defineField, defineType } from 'sanity';

// Global settings used on every page: header, footer, contact details, socials, stats.
export default defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  groups: [
    { name: 'contact', title: 'Contact details', default: true },
    { name: 'social', title: 'Social media' },
    { name: 'header', title: 'Header menu' },
    { name: 'footer', title: 'Footer' },
    { name: 'stats', title: 'Company numbers' },
    { name: 'brand', title: 'Logo & colours' },
    { name: 'labels', title: 'Buttons & messages' },
  ],
  fields: [
    // ── Contact ────────────────────────────────────────────────
    defineField({
      name: 'contact',
      title: 'Contact details',
      type: 'object',
      group: 'contact',
      fields: [
        defineField({ name: 'phone', title: 'Phone (as shown)', type: 'string', description: 'e.g. +91 97277 00459' }),
        defineField({ name: 'email', title: 'Email', type: 'string' }),
        defineField({ name: 'website', title: 'Website (as shown)', type: 'string', description: 'e.g. www.8webcom.com' }),
        defineField({ name: 'address', title: 'Full address', type: 'text', rows: 2 }),
        defineField({ name: 'addressShort', title: 'Short address', type: 'string' }),
        defineField({
          name: 'whatsappNumber',
          title: 'WhatsApp number (digits only, with country code)',
          type: 'string',
          description: 'e.g. 919727700459',
          validation: (R) => R.regex(/^\d{10,15}$/, { name: 'digits' }),
        }),
        defineField({ name: 'whatsappMessage', title: 'WhatsApp pre-filled message', type: 'string' }),
        defineField({ name: 'callHours', title: 'Calling hours', type: 'string', description: 'e.g. Mon - Sat (9:30 AM - 7:00 PM)' }),
        defineField({ name: 'mapsUrl', title: 'Google Maps link (Get Directions)', type: 'url' }),
        defineField({
          name: 'mapEmbedUrl',
          title: 'Google Maps embed URL',
          type: 'url',
          description: 'Google Maps → Share → Embed a map → copy only the src="…" link',
        }),
      ],
    }),

    // ── Social ─────────────────────────────────────────────────
    defineField({
      name: 'socialLinks',
      title: 'Social media links',
      type: 'array',
      group: 'social',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({
              name: 'platform',
              title: 'Platform',
              type: 'string',
              options: {
                list: [
                  { title: 'Facebook', value: 'Facebook' },
                  { title: 'Instagram', value: 'Instagram' },
                  { title: 'WhatsApp', value: 'WhatsApp' },
                  { title: 'LinkedIn', value: 'LinkedIn' },
                  { title: 'YouTube', value: 'YouTube' },
                  { title: 'X (Twitter)', value: 'X' },
                  { title: 'Pinterest', value: 'Pinterest' },
                ],
              },
              validation: (R) => R.required(),
            }),
            defineField({ name: 'url', title: 'Profile URL', type: 'url', validation: (R) => R.required() }),
            defineField({ name: 'showInSidebar', title: 'Show in floating side bar', type: 'boolean', initialValue: true }),
          ],
          preview: { select: { title: 'platform', subtitle: 'url' } },
        }),
      ],
    }),

    // ── Header ─────────────────────────────────────────────────
    defineField({
      name: 'header',
      title: 'Header',
      type: 'object',
      group: 'header',
      fields: [
        defineField({ name: 'navLinks', title: 'Menu items', type: 'array', of: [defineArrayMember({ type: 'navItem' })] }),
        defineField({ name: 'ctaLabel', title: 'Button label', type: 'string', initialValue: 'Get In Touch' }),
        defineField({ name: 'ctaHref', title: 'Button link', type: 'string', initialValue: '/contacts' }),
        defineField({ name: 'sideMenuText', title: 'Side menu "about" text', type: 'text', rows: 4 }),
      ],
    }),

    // ── Footer ─────────────────────────────────────────────────
    defineField({
      name: 'footer',
      title: 'Footer',
      type: 'object',
      group: 'footer',
      fields: [
        defineField({ name: 'aboutText', title: 'Text under the logo', type: 'text', rows: 3, initialValue: 'Give us a call or drop by anytime, we endeavour to answer all enquiries within 24 hours on business days. We will be happy to answer your questions.' }),
        defineField({ name: 'usefulTitle', title: 'Column 1 title', type: 'string', initialValue: 'Useful Link' }),
        defineField({ name: 'usefulLinks', title: 'Column 1 links', type: 'array', of: [defineArrayMember({ type: 'link' })] }),
        defineField({ name: 'servicesTitle', title: 'Column 2 title', type: 'string', initialValue: 'Our Service' }),
        defineField({ name: 'serviceLinks', title: 'Column 2 links', type: 'array', of: [defineArrayMember({ type: 'link' })] }),
        defineField({ name: 'contactTitle', title: 'Contact column title', type: 'string', initialValue: 'Get In Touch' }),
        defineField({ name: 'legalLinks', title: 'Bottom bar links (policies)', type: 'array', of: [defineArrayMember({ type: 'link' })] }),
      ],
    }),

    // ── Stats ──────────────────────────────────────────────────
    defineField({
      name: 'stats',
      title: 'Company numbers',
      description: 'Shown on the homepage stats band, About page and footer.',
      type: 'array',
      group: 'stats',
      of: [defineArrayMember({ type: 'stat' })],
      validation: (R) => R.max(4),
    }),

    // ── Brand colours ──────────────────────────────────────────
    defineField({
      name: 'brandColors',
      title: 'Brand colours',
      type: 'object',
      group: 'brand',
      description:
        'Colours used across the whole website, as a hex code like #0799B3. Leave a box empty to keep the standard colour. Darker shades (hover states, banners) are worked out from these automatically. Check that text stays easy to read after a change.',
      fields: [
        defineField({ name: 'primary', title: 'Main colour (teal: buttons, links, headings’ highlights)', type: 'string', placeholder: '#0799B3', validation: (R) => R.regex(/^#[0-9a-fA-F]{6}$/, { name: 'hex colour' }).error('Use a hex code like #0799B3') }),
        defineField({ name: 'secondary', title: 'Accent colour (orange: stars, ticks, second highlights)', type: 'string', placeholder: '#F58220', validation: (R) => R.regex(/^#[0-9a-fA-F]{6}$/, { name: 'hex colour' }).error('Use a hex code like #F58220') }),
        defineField({ name: 'button', title: 'Button colour (leave empty to use the main colour)', type: 'string', placeholder: 'same as main colour', validation: (R) => R.regex(/^#[0-9a-fA-F]{6}$/, { name: 'hex colour' }).error('Use a hex code like #0799B3') }),
        defineField({ name: 'dark', title: 'Dark colour (charcoal: headings, dark sections)', type: 'string', placeholder: '#1F2429', validation: (R) => R.regex(/^#[0-9a-fA-F]{6}$/, { name: 'hex colour' }).error('Use a hex code like #1F2429') }),
      ],
    }),

    defineField({
      name: 'buttonShape',
      title: 'Button shape',
      type: 'string',
      group: 'brand',
      description: 'Corners of every button on the website.',
      options: {
        list: [
          { title: 'Round (pill)', value: 'pill' },
          { title: 'Slightly rounded', value: 'rounded' },
          { title: 'Square', value: 'square' },
        ],
        layout: 'radio',
      },
      initialValue: 'pill',
    }),

    // ── Logo ───────────────────────────────────────────────────
    defineField({
      name: 'logo',
      title: 'Logo',
      type: 'image',
      group: 'brand',
      description: 'Shown in the header, footer and menus. Leave empty to keep the current logo. A wide PNG or SVG with a transparent background works best.',
    }),

    // ── Buttons & messages ─────────────────────────────────────
    defineField({
      name: 'labels',
      title: 'Buttons & messages',
      type: 'object',
      group: 'labels',
      description: 'Small words around the site: form boxes, buttons, thank-you messages. Leave a box empty to keep the wording shown in grey.',
      fields: [
        defineField({
          name: 'form',
          title: 'Contact & enquiry form',
          type: 'object',
          options: { collapsible: true, collapsed: true },
          fields: [
            defineField({ name: 'namePlaceholder', title: 'Name box', type: 'string', placeholder: 'Your Name *' }),
            defineField({ name: 'mobilePlaceholder', title: 'Mobile box', type: 'string', placeholder: 'Mobile (10 digits) *' }),
            defineField({ name: 'emailPlaceholder', title: 'Email box', type: 'string', placeholder: 'Email Address *' }),
            defineField({ name: 'servicePlaceholder', title: 'Service dropdown (Contact page)', type: 'string', placeholder: 'Select Service *' }),
            defineField({ name: 'messagePlaceholder', title: 'Message box (Contact page)', type: 'string', placeholder: 'Tell us about your project or inquiry... *' }),
            defineField({ name: 'submit', title: 'Send button', type: 'string', placeholder: 'Send Message' }),
            defineField({ name: 'successTitle', title: 'Thank-you title', type: 'string', placeholder: 'Message Delivered!' }),
            defineField({ name: 'successText', title: 'Thank-you text', type: 'text', rows: 2, placeholder: 'Thank you for contacting 8webcom.com! We have received your inquiry and our project consultant will get back to you shortly.' }),
            defineField({ name: 'again', title: '"Send another" button', type: 'string', placeholder: 'Send Another Message' }),
          ],
        }),
        defineField({
          name: 'careers',
          title: 'Careers application form',
          type: 'object',
          options: { collapsible: true, collapsed: true },
          fields: [
            defineField({ name: 'namePlaceholder', title: 'Name box', type: 'string', placeholder: 'Name *' }),
            defineField({ name: 'mobilePlaceholder', title: 'Mobile box', type: 'string', placeholder: 'Mobile (10 digits) *' }),
            defineField({ name: 'emailPlaceholder', title: 'Email box', type: 'string', placeholder: 'Email *' }),
            defineField({ name: 'positionPlaceholder', title: 'Position dropdown', type: 'string', placeholder: 'Select Your Position For Apply *' }),
            defineField({ name: 'fileButton', title: 'Resume button', type: 'string', placeholder: 'Choose file' }),
            defineField({ name: 'noFile', title: 'Text before a resume is chosen', type: 'string', placeholder: 'No file chosen' }),
            defineField({ name: 'submit', title: 'Send button', type: 'string', placeholder: 'Send Message' }),
            defineField({ name: 'successTitle', title: 'Thank-you title', type: 'string', placeholder: 'Application Sent!' }),
            defineField({ name: 'successText', title: 'Thank-you text', type: 'text', rows: 2, placeholder: 'Thank you for submitting your application. Our team will review your details and resume promptly.' }),
            defineField({ name: 'again', title: '"Send another" button', type: 'string', placeholder: 'Submit Another Application' }),
          ],
        }),
        defineField({
          name: 'buttons',
          title: 'Buttons & small labels',
          type: 'object',
          options: { collapsible: true, collapsed: true },
          fields: [
            defineField({ name: 'viewAllServices', title: 'Homepage services: button', type: 'string', placeholder: 'View All Services' }),
            defineField({ name: 'viewAllServicesHref', title: 'Homepage services: button link', type: 'string', placeholder: '/services', description: 'A page on this site (e.g. /services) or a full web address.' }),
            defineField({ name: 'exploreSolution', title: 'Technology cards: link', type: 'string', placeholder: 'Explore Solution' }),
            defineField({ name: 'moreCrm', title: 'CRM cards: link', type: 'string', placeholder: 'More CRM' }),
            defineField({ name: 'contactUs', title: 'Homepage banner & FAQ: "Contact Us" button', type: 'string', placeholder: 'Contact Us' }),
            defineField({ name: 'contactUsHref', title: 'Homepage banner & FAQ: "Contact Us" link', type: 'string', placeholder: '/contacts', description: 'A page on this site (e.g. /contacts) or a full web address.' }),
            defineField({ name: 'verifiedClient', title: 'Reviews: badge', type: 'string', placeholder: 'Verified Client' }),
          ],
        }),
        defineField({
          name: 'menus',
          title: 'Menus',
          type: 'object',
          options: { collapsible: true, collapsed: true },
          fields: [
            defineField({ name: 'followUs', title: 'Menus: social links title', type: 'string', placeholder: 'Follow Us' }),
            defineField({ name: 'sideAboutTitle', title: 'Side menu: about title', type: 'string', placeholder: 'About Us' }),
            defineField({ name: 'sideContactTitle', title: 'Side menu: contact title', type: 'string', placeholder: 'Contact Info' }),
            defineField({ name: 'sideWhatsapp', title: 'Side menu: WhatsApp button', type: 'string', placeholder: 'Chat on WhatsApp' }),
          ],
        }),
        defineField({
          name: 'policy',
          title: 'Policy pages',
          type: 'object',
          options: { collapsible: true, collapsed: true },
          fields: [
            defineField({ name: 'print', title: 'Print button', type: 'string', placeholder: 'Print Document' }),
            defineField({ name: 'quickNav', title: 'Contents title', type: 'string', placeholder: 'Quick Navigation' }),
            defineField({ name: 'lawTitle', title: 'Law box title', type: 'string', placeholder: 'Governing Law' }),
            defineField({ name: 'lawText', title: 'Law box text', type: 'text', rows: 2, placeholder: 'Governed in accordance with the laws of India. Jurisdiction in Ahmedabad, Gujarat.' }),
            defineField({ name: 'questionsTitle', title: 'Questions box title', type: 'string', placeholder: 'Questions on this policy?' }),
            defineField({ name: 'questionsText', title: 'Questions box text', type: 'text', rows: 2, placeholder: 'Our compliance and client management team in Ahmedabad is ready to assist you directly.' }),
            defineField({ name: 'contactButton', title: 'Questions box button', type: 'string', placeholder: 'Contact Us Directly' }),
            defineField({ name: 'contactButtonHref', title: 'Questions box button link', type: 'string', placeholder: '/contacts', description: 'A page on this site (e.g. /contacts) or a full web address.' }),
            defineField({ name: 'overview', title: 'Overview label', type: 'string', placeholder: 'Official Overview' }),
            defineField({ name: 'support', title: 'Bottom link label', type: 'string', placeholder: 'Support Center' }),
          ],
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: 'Site Settings' }) },
});
