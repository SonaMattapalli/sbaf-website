import { Link } from 'react-router-dom';
import { LegalPage, Section } from '../components/LegalPage';
import { SITE } from '../data/site';

const OFFICER_EMAIL = 'nodalofficer@sbaf.in';

export default function Privacy() {
  return (
    <LegalPage title="Privacy Policy" updated="23 December 2026"
      text="What personal information we collect, why we need it, who we share it with, and the choices you have.">
      <Section title="1. Who we are">
        <p>{SITE.legalName} (“SBAF”, “we”, “us”) is a non-banking financial company that finances two-wheelers. Our CIN is {SITE.cin} and our registered office is at {SITE.office}.</p>
        <p>This policy covers this website, its chat, and the loan enquiries and applications you make to us. We handle personal information in line with the Digital Personal Data Protection Act, 2023 and its rules, as they apply to us, and the directions of the Reserve Bank of India (RBI).</p>
      </Section>

      <Section title="2. What we collect on this website">
        <ul>
          <li><strong>Chat:</strong> your mobile number, your name, the type of two-wheeler finance you are looking for, anything else you type, and the page you were on.</li>
          <li><strong>Calls, email and WhatsApp:</strong> your contact details and what you tell us.</li>
          <li><strong>Technical information:</strong> the companies that host this website and its chat receive standard details such as your IP address and browser type, which are needed to deliver pages and keep them secure.</li>
        </ul>
        <p>Please do not send your Aadhaar number, PAN, bank details, passwords or OTPs through the chat.</p>
      </Section>

      <Section title="3. What we collect when you apply for a loan">
        <ul>
          <li><strong>Identity and address:</strong> photographs, PAN or Form 60, and an officially valid document. Giving your Aadhaar number is voluntary; you can use another valid document instead.</li>
          <li><strong>Income and repayment:</strong> salary slips, bank statements, tax returns and similar records.</li>
          <li><strong>Credit history:</strong> reports from credit information companies.</li>
          <li><strong>Vehicle details:</strong> registration, insurance and, for a pre-owned vehicle, its valuation and the seller’s identity details.</li>
          <li><strong>Other people:</strong> details of your guarantor, co-applicant and references. Please tell them before you share their details with us.</li>
        </ul>
      </Section>

      <Section title="4. How we use it">
        <ul>
          <li>to reply to your enquiry and call or message you about it;</li>
          <li>to verify your identity and assess your loan application;</li>
          <li>to give you the loan, collect repayments and return your documents;</li>
          <li>to handle complaints and prevent fraud; and</li>
          <li>to meet legal duties, including KYC, anti-money laundering and credit reporting rules.</li>
        </ul>
        <p>We use your information with your consent, or where the law allows or requires us to use it. We do not sell it, and we do not give it to others for their marketing.</p>
      </Section>

      <Section title="5. Who we share it with">
        <p>We share only what is needed, with:</p>
        <ul>
          <li>companies that provide our website, chat, data storage and other technology;</li>
          <li>dealers, valuers, verification agencies, and collection and recovery agents working for us, who must keep it confidential;</li>
          <li>credit information companies, the Central KYC Records Registry, and vehicle and security-interest registries;</li>
          <li>RBI, the Financial Intelligence Unit – India, courts, police and other authorities, where the law requires it; and</li>
          <li>anyone else you agree to in writing.</li>
        </ul>
        <p>Some technology providers may store or process information outside India, where the law permits this.</p>
      </Section>

      <Section title="6. Cookies, maps and links">
        <p>We do not use advertising or analytics cookies on this website. Your browser temporarily remembers two things while the tab is open: that you have seen our opening animation, and your chat, so that it continues as you move between pages.</p>
        <p>The map on our Contact page comes from Google, which may set its own cookies. WhatsApp and other websites we link to have their own privacy policies.</p>
      </Section>

      <Section title="7. How long we keep it">
        <ul>
          <li><strong>Enquiries:</strong> for as long as we need them to deal with your enquiry, unless the law requires longer.</li>
          <li><strong>Loans:</strong> identity and transaction records for at least five years after your loan account is closed or our relationship ends, whichever is later, as the law requires.</li>
        </ul>
      </Section>

      <Section title="8. How we protect it">
        <p>This website uses a secure (HTTPS) connection, and we treat customer information as confidential. No system is completely secure. If a breach affects your personal information, we will inform you and the authorities as the law requires.</p>
      </Section>

      <Section title="9. Your choices and rights">
        <p>You can ask us to:</p>
        <ul>
          <li>tell you what personal information we hold about you and who we have shared it with;</li>
          <li>correct or update it;</li>
          <li>delete it, unless we must keep it by law or for a loan that is still open;</li>
          <li>stop using it where we rely on your consent, or stop contacting you about new loans; and</li>
          <li>record someone who can use these rights for you if you die or cannot act for yourself.</li>
        </ul>
        <p>Withdrawing consent does not affect what we did before, and we may then be unable to continue with your enquiry or application. To make a request, email <a href={`mailto:${OFFICER_EMAIL}`}>{OFFICER_EMAIL}</a>. We may need to confirm your identity first.</p>
      </Section>

      <Section title="10. Children">
        <p>This website and our loans are for adults. We do not knowingly collect information from anyone under 18.</p>
      </Section>

      <Section title="11. Questions and complaints">
        <p>Contact our Grievance Redressal Officer, M. Krishna Aditya, at <a href={`mailto:${OFFICER_EMAIL}`}>{OFFICER_EMAIL}</a> or <a href={`tel:${SITE.phone}`}>{SITE.phoneDisplay}</a>, or write to our registered office. Our <Link to="/grievance-redressal">Grievance Redressal page</Link> explains how to take a complaint further. You may also complain to the Data Protection Board of India, as the Act provides.</p>
      </Section>

      <Section title="12. Changes to this policy">
        <p>We will post any change on this page and update the date at the top.</p>
      </Section>
    </LegalPage>
  );
}
