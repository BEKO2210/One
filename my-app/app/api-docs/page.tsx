export const metadata = {
  title: "API Documentation - NeuralForge AI",
  description: "API documentation for NeuralForge AI platform",
};

export default function ApiDocsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-4">API Documentation</h1>
      <p className="text-muted-foreground mb-8">
        Integrate NeuralForge AI into your applications with our REST API.
      </p>

      <div className="prose dark:prose-invert max-w-none">
        <h2>Authentication</h2>
        <p>
          All API requests require an API key. Include your API key in the Authorization header:
        </p>
        <pre className="bg-muted p-4 rounded-lg">
          Authorization: Bearer YOUR_API_KEY
        </pre>

        <h2>Base URL</h2>
        <pre className="bg-muted p-4 rounded-lg">
          https://api.neuralforge.ai/v1
        </pre>

        <h2>Endpoints</h2>

        <h3>Generate Image</h3>
        <pre className="bg-muted p-4 rounded-lg">
POST /generate/image

Request Body:
{
  "prompt": "A beautiful sunset over mountains",
  "size": "1024x1024",
  "quality": "standard",
  "style": "vivid"
}

Response:
{
  "url": "https://...",
  "revisedPrompt": "...",
  "remainingCredits": 90
}
        </pre>

        <h3>Generate Text</h3>
        <pre className="bg-muted p-4 rounded-lg">
POST /generate/text

Request Body:
{
  "prompt": "Write a blog post about AI",
  "maxTokens": 1000,
  "temperature": 0.7
}

Response:
{
  "text": "...",
  "remainingCredits": 99
}
        </pre>

        <h3>Generate Code</h3>
        <pre className="bg-muted p-4 rounded-lg">
POST /generate/code

Request Body:
{
  "prompt": "Create a React button component",
  "language": "typescript"
}

Response:
{
  "code": "...",
  "remainingCredits": 98
}
        </pre>

        <h2>Credit Costs</h2>
        <table className="w-full">
          <thead>
            <tr>
              <th>Endpoint</th>
              <th>Cost</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Generate Image</td>
              <td>10 credits</td>
            </tr>
            <tr>
              <td>Generate Text</td>
              <td>1 credit</td>
            </tr>
            <tr>
              <td>Generate Code</td>
              <td>2 credits</td>
            </tr>
            <tr>
              <td>AI Chat</td>
              <td>1 credit</td>
            </tr>
            <tr>
              <td>Generate Voice</td>
              <td>5 credits</td>
            </tr>
            <tr>
              <td>Video Script</td>
              <td>3 credits</td>
            </tr>
          </tbody>
        </table>

        <h2>Rate Limits</h2>
        <ul>
          <li>Free: 10 requests per minute</li>
          <li>Pro: 60 requests per minute</li>
          <li>Business: 300 requests per minute</li>
        </ul>

        <h2>Error Codes</h2>
        <table className="w-full">
          <thead>
            <tr>
              <th>Code</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>400</td>
              <td>Bad Request - Invalid parameters</td>
            </tr>
            <tr>
              <td>401</td>
              <td>Unauthorized - Invalid API key</td>
            </tr>
            <tr>
              <td>403</td>
              <td>Forbidden - Insufficient credits</td>
            </tr>
            <tr>
              <td>429</td>
              <td>Too Many Requests - Rate limit exceeded</td>
            </tr>
            <tr>
              <td>500</td>
              <td>Internal Server Error</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
