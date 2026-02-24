export const metadata = {
  title: "Privacy Policy - NeuralForge AI",
  description: "Privacy Policy for NeuralForge AI platform",
};

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-8">Privacy Policy</h1>
      
      <div className="prose dark:prose-invert">
        <p className="text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>

        <h2>1. Information We Collect</h2>
        <p>We collect the following information:</p>
        <ul>
          <li>Account information (name, email)</li>
          <li>Usage data (generations, credits used)</li>
          <li>Payment information (processed by Stripe)</li>
          <li>Technical data (IP address, browser type)</li>
        </ul>

        <h2>2. How We Use Your Information</h2>
        <p>We use your information to:</p>
        <ul>
          <li>Provide and improve our services</li>
          <li>Process payments and manage subscriptions</li>
          <li>Communicate with you about your account</li>
          <li>Prevent fraud and abuse</li>
        </ul>

        <h2>3. Data Storage and Security</h2>
        <p>
          We use industry-standard security measures to protect your data.
          Your information is stored securely and encrypted at rest.
        </p>

        <h2>4. Third-Party Services</h2>
        <p>We use the following third-party services:</p>
        <ul>
          <li>OpenAI for AI generation services</li>
          <li>Stripe for payment processing</li>
          <li>GitHub and Google for authentication</li>
        </ul>

        <h2>5. Your Rights</h2>
        <p>You have the right to:</p>
        <ul>
          <li>Access your personal data</li>
          <li>Request correction of your data</li>
          <li>Request deletion of your account</li>
          <li>Export your data</li>
        </ul>

        <h2>6. Data Retention</h2>
        <p>
          We retain your data for as long as your account is active. Upon account deletion,
          we will remove your personal information within 30 days.
        </p>

        <h2>7. Changes to This Policy</h2>
        <p>
          We may update this privacy policy from time to time. We will notify you of any
          significant changes via email or through the service.
        </p>

        <h2>8. Contact Us</h2>
        <p>
          For privacy-related questions, please contact us at{" "}
          <a href="mailto:privacy@neuralforge.ai">privacy@neuralforge.ai</a>.
        </p>
      </div>
    </div>
  );
}
