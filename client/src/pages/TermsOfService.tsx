import { Navbar } from "@/components/layout/Navbar";

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <div className="container mx-auto px-4 py-32 max-w-4xl">
        <h1 className="text-4xl font-bold font-display mb-8">Terms of Service</h1>
        
        <div className="prose prose-invert max-w-none space-y-6 text-muted-foreground">
          <p>Last updated: {new Date().toLocaleDateString()}</p>

          <h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">1. Acceptance of Terms</h2>
          <p>
            By accessing and using the website of World Operators LLC ("Company," "we," "us," or "our"), you accept and agree to be bound by the terms and provision of this agreement.
          </p>

          <h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">2. Services</h2>
          <p>
            World Operators LLC provides brand ambassador services and smart vending solutions. All services are subject to separate service agreements and contracts. The information provided on this website is for general informational purposes only.
          </p>

          <h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">3. Intellectual Property</h2>
          <p>
            The content, organization, graphics, design, compilation, and other matters related to the Site are protected under applicable copyrights, trademarks, and other proprietary (including but not limited to intellectual property) rights.
          </p>

          <h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">4. Limitation of Liability</h2>
          <p>
            In no event shall World Operators LLC be liable for any special, incidental, indirect, or consequential damages whatsoever arising out of or in connection with your access or use or inability to access or use the Site.
          </p>

          <h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">5. Governing Law</h2>
          <p>
            These Terms shall be governed and construed in accordance with the laws of the State of California, without regard to its conflict of law provisions.
          </p>
        </div>
      </div>
    </div>
  );
}
