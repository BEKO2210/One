export const metadata = {
  title: "Terms of Service - NeuralForge AI",
  description: "Terms of Service for NeuralForge AI platform",
};

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-8">Terms of Service</h1>
      
      <div className="prose dark:prose-invert">
        <p className="text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>

        <h2>1. Acceptance of Terms</h2>
        <p>
          By accessing and using NeuralForge AI, you agree to be bound by these Terms of Service.
          If you do not agree to these terms, please do not use our service.
        </p>

        <h2>2. Description of Service</h2>
        <p>
          NeuralForge AI provides AI-powered content generation tools including image generation,
          text writing, code assistance, chat, voice generation, and video script writing.
        </p>

        <h2>3. User Accounts</h2>
        <p>
          You are responsible for maintaining the confidentiality of your account information
          and for all activities that occur under your account.
        </p>

        <h2>4. Acceptable Use</h2>
        <p>You agree not to use the service to:</p>
        <ul>
          <li>Generate illegal, harmful, or offensive content</li>
          <li>Violate any applicable laws or regulations</li>
          <li>Infringe on intellectual property rights</li>
          <li>Spam or harass others</li>
          <li>Attempt to gain unauthorized access to the service</li>
        </ul>

        <h2>5. Credits and Billing</h2>
        <p>
          Credits are used to access AI generation features. Credits are non-refundable
          except where required by law. Subscription fees are billed in advance.
        </p>

        <h2>6. Limitation of Liability</h2>
        <p>
          NeuralForge AI is provided "as is" without warranties of any kind. We are not
          liable for any damages arising from your use of the service.
        </p>

        <h2>7. Changes to Terms</h2>
        <p>
          We reserve the right to modify these terms at any time. Continued use of the
          service constitutes acceptance of the updated terms.
        </p>

        <h2>8. Contact</h2>
        <p>
          For questions about these terms, please contact us at{" "}
          <a href="mailto:legal@neuralforge.ai">legal@neuralforge.ai</a>.
        </p>
      </div>
    </div>
  );
}
