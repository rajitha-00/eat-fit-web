import Link from "next/link";

export const metadata = {
  title: "Privacy Policy | EatFit",
  description: "EatFit privacy policy for our website, ordering services, and Uber Eats integration.",
  alternates: { canonical: "https://eatfit.lk/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: "64px 24px", color: "#1f2937", lineHeight: 1.7 }}>
      <p><Link href="/">← Back to EatFit</Link></p>
      <h1>Privacy Policy</h1>
      <p>Effective date: December 17, 2026</p>
      <p>EatFit Healthy Kitchen (“EatFit”, “we”, “us”) respects your privacy. This policy explains how we collect, use, and protect information when you use eatfit.lk, place an order, or interact with our delivery-platform integrations.</p>
      <h2>Information we collect</h2>
      <p>We may collect your name, phone number, email address, delivery address, order details, payment references, and technical information needed to operate and secure our services.</p>
      <h2>How we use information</h2>
      <p>We use information to process orders, provide customer support, manage delivery, maintain the POS system, prevent fraud, improve our services, and operate authorized integrations such as Uber Eats.</p>
      <h2>Sharing</h2>
      <p>We share only the information needed to complete an order with payment, delivery, hosting, analytics, and marketplace providers. We do not sell personal information.</p>
      <h2>Security and retention</h2>
      <p>We use access controls and reasonable technical safeguards. We retain information only as long as needed for service, legal, accounting, and dispute-resolution purposes.</p>
      <h2>Your choices</h2>
      <p>You may request access, correction, or deletion of your personal information, subject to legal and operational requirements.</p>
      <h2>Contact</h2>
      <p>For privacy questions, contact EatFit through the contact details published on <a href="https://eatfit.lk">eatfit.lk</a>.</p>
    </main>
  );
}
