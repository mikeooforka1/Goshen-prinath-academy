import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

// Standalone public information page. It does not modify account, exam or API behaviour.
const sections = [
  {
    title: '1. Agreement and scope',
    paragraphs: [
      'These Terms of Use explain the rules for accessing the Goshen Prinath Academy website and its student, teacher and administrative services. By using the platform, you agree to comply with these rules and applicable school policies.',
      'If you are a parent or guardian assisting a student, you must use the platform only in a manner authorised by the Academy.'
    ]
  },
  {
    title: '2. Authorised accounts and responsibilities',
    paragraphs: [
      'Access to student, teacher and administrative functions is intended only for authorised users. You must provide accurate information, use your assigned role and keep your password and other login credentials confidential.',
      'Do not access another person’s account or share credentials. Report suspected unauthorised access to the Academy promptly.'
    ]
  },
  {
    title: '3. Academic records and results',
    paragraphs: [
      'Grades, assessment scores, attendance information, reports and other school records are made available for legitimate educational purposes. Users must not forge, manipulate, distribute without authority or otherwise misuse these records.',
      'If you believe an academic record is incorrect, contact the Academy through its official channels for review. Information displayed online may be subject to authorised correction.'
    ]
  },
  {
    title: '4. Computer-based tests and examinations',
    paragraphs: [
      'Students must follow examination instructions and the Academy’s academic integrity rules. Cheating, impersonation, sharing restricted examination questions, using prohibited assistance or attempting to bypass examination controls is not permitted.',
      'The Academy may review suspected misconduct and apply its established academic or disciplinary procedures. Technical problems during an assessment should be reported promptly to the responsible teacher or administrator.'
    ]
  },
  {
    title: '5. Acceptable platform use',
    paragraphs: [
      'Do not upload malicious code, interfere with platform operation, probe for security weaknesses without permission, scrape protected information, harass other users, impersonate others or use the service for unlawful purposes.',
      'Teachers and administrators must access student information only as needed for their authorised duties.'
    ]
  },
  {
    title: '6. Student information and privacy',
    paragraphs: [
      'The platform processes personal and academic information to support school operations. Users must respect the confidentiality of student and staff information and must not disclose it without proper authorisation.',
      'For details about data handling and privacy requests, please review the Privacy Policy.'
    ],
    link: { to: '/privacy-policy', label: 'Read the Privacy Policy' }
  },
  {
    title: '7. Content and intellectual property',
    paragraphs: [
      'School-provided content, platform branding, documents and software may be protected by intellectual-property rights. Users may access or use these materials only for authorised educational or administrative purposes, unless additional permission is granted.'
    ]
  },
  {
    title: '8. Availability and service changes',
    paragraphs: [
      'The Academy aims to provide reliable access, but connectivity problems, maintenance and technical interruptions may affect availability. Features and procedures may change to meet educational, operational or security needs.',
      'Users should retain copies of important permitted records where appropriate and report technical difficulties through official support channels.'
    ]
  },
  {
    title: '9. Restricted or suspended access',
    paragraphs: [
      'The Academy may restrict access when an account is no longer authorised, there is a credible security concern, or a user breaches these terms or applicable school rules. Any action will be subject to applicable law and Academy procedures.'
    ]
  },
  {
    title: '10. Updates to these terms',
    paragraphs: [
      'These Terms of Use may be revised to reflect changes in school procedures, the platform or legal requirements. The current version will be available on this page, with an updated revision date when changes are published.'
    ]
  },
  {
    title: '11. Contact and questions',
    paragraphs: [
      'For questions about these terms, account access, examinations or academic information, contact Goshen Prinath Academy using its official contact page.'
    ],
    link: { to: '/contact', label: 'Contact the Academy' }
  }
];

const TermsOfUse = () => {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Terms of Use | Goshen Prinath Academy';
    return () => { document.title = previousTitle; };
  }, []);

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <Link to="/" className="text-sm font-bold text-primary hover:opacity-80">Goshen Prinath Academy</Link>
          <Link to="/login-authentication" className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-primary hover:text-primary">Back to login</Link>
        </div>
      </header>
      <section className="border-b border-slate-200 bg-gradient-to-br from-primary/10 via-white to-secondary/10">
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <span className="inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">School platform guidelines</span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">Terms of Use</h1>
          <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">Guidelines for students, parents, teachers and administrators using the Goshen Prinath Academy digital platform.</p>
          <p className="mt-4 text-sm font-medium text-slate-500">Page prepared: 14 November 2026</p>
        </div>
      </section>
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <div className="space-y-9">
            {sections.map((section) => (
              <section key={section.title} aria-label={section.title}>
                <h2 className="text-xl font-semibold text-slate-900">{section.title}</h2>
                {section.paragraphs.map((paragraph) => <p key={paragraph} className="mt-3 leading-7 text-slate-600">{paragraph}</p>)}
                {section.link && <Link to={section.link.to} className="mt-3 inline-block font-semibold text-primary hover:underline">{section.link.label}</Link>}
              </section>
            ))}
          </div>
        </article>
        <nav aria-label="Legal pages" className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <Link to="/terms-of-service" className="text-primary hover:underline">Terms of Service</Link>
          <Link to="/privacy-policy" className="text-primary hover:underline">Privacy Policy</Link>
          <Link to="/contact" className="text-primary hover:underline">Contact</Link>
        </nav>
      </div>
    </main>
  );
};

export default TermsOfUse;
