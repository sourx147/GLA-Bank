import { Link, useParams } from 'react-router-dom';
import Logo from '@/components/ui/Logo';

const pages: Record<string, { title: string; intro: string; sections: { heading: string; body: string }[] }> = {
  terms: { title: 'Terms of use', intro: 'These terms explain the conditions for accessing and using the ORIKAI website and digital interface.', sections: [
    { heading: 'Website information', body: 'The website is provided for general information. Content may be updated, corrected or withdrawn without notice. You are responsible for checking that information is current and suitable for your circumstances.' },
    { heading: 'No automatic financial offer', body: 'Website content is not, by itself, an offer to provide credit, accept deposits, open a regulated account or provide a financial product. Any service, if and when offered, will be governed by separate product documentation and applicable law.' },
    { heading: 'Acceptable use', body: 'You must not misuse the website, attempt unauthorised access, interfere with its operation or submit information that is false, unlawful or belongs to another person without authority.' },
    { heading: 'Third-party services', body: 'Links to external websites are provided for convenience. ORIKAI does not control third-party content and does not imply endorsement or partnership merely by linking to it.' },
    { heading: 'Changes and contact', body: 'These terms may be revised as the service develops. Contact ORIKAI through the official contact channel published on this website for questions.' },
  ]},
  privacy: { title: 'Privacy policy', intro: 'This policy describes the principles that should govern the collection and handling of personal information through ORIKAI digital channels.', sections: [
    { heading: 'Information collected', body: 'Depending on the features used, information may include contact details, account identifiers, technical data and information voluntarily submitted through forms. Do not submit passwords, PINs or full payment credentials through general contact forms.' },
    { heading: 'Purpose and lawful handling', body: 'Personal information should be collected only for specified purposes, handled on an appropriate legal basis, limited to what is necessary and retained only for as long as required.' },
    { heading: 'Sharing and service providers', body: 'Information should only be shared where necessary for a stated purpose, with appropriate safeguards, or where required or permitted by applicable law. No sale of personal information is intended.' },
    { heading: 'Security and retention', body: 'Reasonable technical and organisational safeguards should be used. No internet transmission or storage system can be guaranteed completely secure.' },
    { heading: 'Your choices and contact', body: 'You may request access, correction or further information about personal information handled through ORIKAI channels, subject to applicable law and identity verification.' },
  ]},
  cookies: { title: 'Cookie policy', intro: 'Cookies and similar technologies may be used to operate the website and understand how its pages are used.', sections: [
    { heading: 'Essential technologies', body: 'Strictly necessary storage may support core website functions, security and user preferences.' },
    { heading: 'Analytics and preferences', body: 'Optional analytics or preference technologies should only be activated with appropriate notice and consent where required by law.' },
    { heading: 'Managing cookies', body: 'You can manage or delete cookies through your browser settings. Disabling essential cookies may affect website functionality.' },
  ]},
  security: { title: 'Security & fraud prevention', intro: 'Protecting customers and preventing misuse are important principles for any digital financial service.', sections: [
    { heading: 'Protect your credentials', body: 'Never share your password, PIN, one-time verification code or recovery phrase. ORIKAI representatives should never ask you to disclose your full password or one-time code.' },
    { heading: 'Recognise suspicious messages', body: 'Be cautious of unexpected messages, urgent payment requests, unfamiliar links and requests to install remote-access software. Verify contact details independently before responding.' },
    { heading: 'Report a concern', body: 'If you believe your information has been exposed, stop interacting with the suspicious message and contact the relevant service provider through a verified channel.' },
  ]},
  disclaimer: { title: 'Important information', intro: 'Please read this information before relying on any content published on the ORIKAI website.', sections: [
    { heading: 'Regulatory status', body: 'The ORIKAI website name and presentation do not, by themselves, establish the regulatory status of the operating entity. Banking, deposit-taking, lending, payment or other regulated services may only be offered where the relevant entity holds the required authorisations and satisfies applicable law.' },
    { heading: 'Indicative rate', body: 'Any displayed 2% rate is indicative only. The applicable rate period, fees, total cost of credit, eligibility, repayment schedule and other conditions must be stated in formal product documentation before a customer makes a decision.' },
    { heading: 'Banking partners', body: 'ORIKAI identifies BSP Financial Group, Kina Bank, ANZ Papua New Guinea, Westpac Bank (PNG) and TISA Bank as banking partners. The precise scope of each relationship, services and permitted use of names or marks is governed by the relevant written agreement.' },
    { heading: 'Independent advice', body: 'Information on this website is general in nature and is not personal financial, legal or tax advice. Consider your circumstances and obtain independent advice where appropriate.' },
  ]},
};

export default function LegalPage() {
  const { slug = 'terms' } = useParams();
  const page = pages[slug] ?? pages.terms;
  return <main className="min-h-screen bg-[#f5f7f8] text-[#1c2936]">
    <header className="border-b border-slate-200 bg-white"><div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-5"><Link to="/"><Logo size="md"/></Link><Link to="/" className="text-sm font-semibold text-[#087f79]">Back to home</Link></div></header>
    <article className="mx-auto max-w-4xl px-5 py-14 sm:py-20"><p className="text-xs font-bold uppercase tracking-[.2em] text-[#087f79]">ORIKAI · Legal information</p><h1 className="mt-4 font-serif text-4xl text-[#17364e] sm:text-5xl">{page.title}</h1><p className="mt-6 max-w-3xl text-base leading-8 text-slate-600">{page.intro}</p><div className="mt-12 space-y-9">{page.sections.map((section) => <section key={section.heading} className="border-t border-slate-200 pt-6"><h2 className="text-lg font-bold text-[#17364e]">{section.heading}</h2><p className="mt-3 text-sm leading-7 text-slate-600">{section.body}</p></section>)}</div><p className="mt-12 border-t border-slate-200 pt-6 text-xs leading-6 text-slate-400">This page is a general website policy draft and must be reviewed and completed against ORIKAI's actual legal entity, operating model, data practices and applicable Papua New Guinea requirements before publication.</p></article>
  </main>;
}
