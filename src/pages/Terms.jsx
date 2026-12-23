import { Link } from 'react-router-dom';
import { LegalPage, Section } from '../components/LegalPage';
import { SITE } from '../data/site';

export default function Terms() {
  return (
    <LegalPage title="Terms & Conditions" updated="23 December 2026"
      text="The terms for using this website. Your loan has its own documents, which you receive before you sign.">
      <Section title="1. About these terms">
        <p>This website is run by {SITE.legalName} (“SBAF”, “we”, “us”), CIN {SITE.cin}, registered office {SITE.office}. By using it, you agree to these terms. If you do not agree, please do not use the website.</p>
      </Section>

      <Section title="2. Information, not a loan offer">
        <ul>
          <li>What you read here is general information. It is not a loan offer, a promise of approval, or financial advice.</li>
          <li>Sending an enquiry or chatting with us is not a loan application and does not mean a loan has been approved.</li>
          <li>Every loan depends on our checks of your identity, income, repayment capacity and the vehicle.</li>
          <li>We currently finance two-wheelers only. Some of our policies also cover four-wheelers, which we do not offer at present.</li>
        </ul>
      </Section>

      <Section title="3. Interest, charges and loan terms">
        <p>Our interest rate ranges and charges are in the Interest Rate and Charges Policy on our <Link to="/policies">Policies page</Link>. The rate and charges for your own loan will be in your sanction letter, Key Facts Statement and loan agreement.</p>
        <p>If this website and your signed loan documents say different things, your loan documents apply. Nothing in these terms reduces your rights under those documents, our Fair Practices Code or the law.</p>
      </Section>

      <Section title="4. The chat assistant">
        <p>The chat on this website is automated. It collects your details so that our team can contact you. It cannot approve a loan or agree terms on our behalf.</p>
      </Section>

      <Section title="5. Stay safe from fraud">
        <ul>
          <li>Never share an OTP, PIN, password or card details with anyone who says they are from SBAF.</li>
          <li>Our agents may not collect application or processing fees in cash. Always ask for a receipt from {SITE.legalName} for any payment.</li>
          <li>If something seems wrong, call us on <a href={`tel:${SITE.phone}`}>{SITE.phoneDisplay}</a> before you pay or sign anything.</li>
        </ul>
      </Section>

      <Section title="6. Using this website">
        <p>Please give true information, and only your own details or those you have permission to share. Do not misuse the website, for example by trying to break into it, disrupting it, copying it to mislead others, or pretending to be SBAF or another person.</p>
      </Section>

      <Section title="7. Our name and content">
        <p>The SBAF name, logo, text and design belong to us or are used with permission. You may view and print pages and policies for your own use. Please ask us before using them for anything else.</p>
      </Section>

      <Section title="8. Other websites">
        <p>We link to services run by others, such as WhatsApp, Google Maps and the RBI complaints portal. We do not control them and are not responsible for their content.</p>
      </Section>

      <Section title="9. Accuracy and availability">
        <p>We try to keep this website correct and working, but we cannot promise that it will always be available or free of errors. Please confirm important details with us before relying on them. As far as the law allows, we are not responsible for loss caused only by using, or being unable to use, this website.</p>
      </Section>

      <Section title="10. Privacy and complaints">
        <p>Our <Link to="/privacy-policy">Privacy Policy</Link> explains how we handle personal information. For any complaint, see our <Link to="/grievance-redressal">Grievance Redressal page</Link>.</p>
      </Section>

      <Section title="11. Law">
        <p>Indian law applies to these terms. The courts with jurisdiction at Rajahmundry, Andhra Pradesh will deal with any dispute about them. This does not affect your right to approach RBI, a consumer commission or any other authority.</p>
      </Section>

      <Section title="12. Changes and contact">
        <p>We may update these terms, and will change the date at the top when we do. Questions? Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a> or call <a href={`tel:${SITE.phone}`}>{SITE.phoneDisplay}</a>.</p>
      </Section>
    </LegalPage>
  );
}
