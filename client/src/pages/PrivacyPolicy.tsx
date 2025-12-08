import { Navbar } from "@/components/layout/Navbar";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <div className="container mx-auto px-4 py-32 max-w-4xl">
        <h1 className="text-4xl font-bold font-display mb-8">Privacy Policy</h1>
        
        <div className="prose prose-invert max-w-none space-y-6 text-muted-foreground">
          <p>Last updated: {new Date().toLocaleDateString()}</p>
          
          <p>
            World Operators LLC ("we," "our," or "us") respects your privacy and is committed to protecting it through our compliance with this policy.
          </p>

          <h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">1. Information We Collect</h2>
          <p>
            We collect information that you provide directly to us, such as when you fill out our contact form, request information, or communicate with us. This may include:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Name and contact information</li>
            <li>Company details</li>
            <li>Message content and other information you choose to provide</li>
          </ul>

          <h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">2. How We Use Your Information</h2>
          <p>
            We use the information we collect to:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Provide, maintain, and improve our services</li>
            <li>Respond to your comments, questions, and requests</li>
            <li>Send you technical notices, updates, security alerts, and support messages</li>
            <li>Communicate with you about products, services, offers, and events</li>
          </ul>

          <h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">3. Data Security</h2>
          <p>
            We implement appropriate technical and organizational measures to maintain the safety of your personal information. However, please be aware that no method of transmission over the internet or method of electronic storage is 100% secure.
          </p>

          <h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">4. Contact Us</h2>
          <p>
            If you have any questions about this Privacy Policy, please contact us via our website contact form.
          </p>
        </div>
      </div>
    </div>
  );
}
