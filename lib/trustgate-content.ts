export const REPOSITORY_URL = 'https://github.com/mja2001/TrustGate402'

export const navItems = [
  { href: '#problem', label: 'Problem' },
  { href: '#features', label: 'Features' },
  { href: '#handshake', label: 'Handshake' },
  { href: '#architecture', label: 'Architecture' },
  { href: '#developers', label: 'Developers' },
  { href: '#roadmap', label: 'Roadmap' },
]

export const heroCredentials = [
  'Concordium Testnet',
  'ERC-8004 / CIS-8004',
  'x402 micropayments',
  'MCP and A2A ready',
]

export const problems = [
  {
    title: 'Sybil and spam flooding',
    points: [
      'Anyone can spin up 1,000 anonymous bots to scrape, drain, or manipulate open APIs and agent marketplaces.',
      'API keys fail for autonomous agent-to-agent discovery and on-demand tool calls.',
      'Rate limits alone cannot tell human-backed agents from coordinated botnets.',
    ],
  },
  {
    title: 'Zero compliance and legal accountability',
    points: [
      'Regulated APIs, merchants, and financial vaults cannot legally serve anonymous bots for restricted actions.',
      'Requiring raw KYC or PII on every call creates privacy risk and breach liability.',
      'There is no standard way to enforce spend caps, minimum age, or jurisdiction checks cryptographically.',
    ],
  },
]

export type Caller = 'verified' | 'anonymous'

export type TraceLine =
  | { kind: 'request'; text: string }
  | { kind: 'response'; text: string; highlight?: boolean }
  | { kind: 'note'; text: string }
  | { kind: 'check'; text: string; passed: boolean }

export type HandshakeStep = {
  id: string
  label: string
  summary: string
  trace: Record<Caller, TraceLine[]>
}

export const handshakeSteps: HandshakeStep[] = [
  {
    id: 'discovery',
    label: 'Agent discovery',
    summary: 'The agent finds the gated endpoint through /.well-known/agent.json and sends a tool request.',
    trace: {
      verified: [
        { kind: 'request', text: 'GET /.well-known/agent.json' },
        { kind: 'response', text: '200 OK  agent card discovered' },
        { kind: 'request', text: 'POST /api/complicart/checkout' },
        { kind: 'note', text: 'tool request held at the gate' },
      ],
      anonymous: [
        { kind: 'request', text: 'GET /.well-known/agent.json' },
        { kind: 'response', text: '404 Not Found  no CIS-8004 card published' },
        { kind: 'request', text: 'POST /api/complicart/checkout' },
        { kind: 'note', text: 'tool request forwarded to the gate for evaluation' },
      ],
    },
  },
  {
    id: 'gate',
    label: 'Card and ZK gate',
    summary: 'TrustGate402 validates the agent card, spend cap, and Concordium ZK compliance badge. Unverified bots are blocked.',
    trace: {
      verified: [
        { kind: 'check', text: 'CIS-8004 agent card resolved', passed: true },
        { kind: 'check', text: 'owner commitment verified on-chain', passed: true },
        { kind: 'check', text: 'spend cap within policy', passed: true },
        { kind: 'check', text: 'ZK badge: human-backed, age 21+, jurisdiction allowed', passed: true },
        { kind: 'note', text: 'PII disclosed to merchant: 0 bytes' },
      ],
      anonymous: [
        { kind: 'check', text: 'CIS-8004 agent card resolved', passed: false },
        { kind: 'check', text: 'ZK compliance badge present', passed: false },
        { kind: 'response', text: '403 Forbidden  gate closed to unverified caller', highlight: true },
        { kind: 'note', text: 'request dropped before any tool runs' },
      ],
    },
  },
  {
    id: 'challenge',
    label: 'HTTP 402 challenge',
    summary: 'The server returns 402 Payment Required with the price, pay-to address, and Concordium x402 terms.',
    trace: {
      verified: [
        { kind: 'response', text: '402 Payment Required', highlight: true },
        { kind: 'note', text: 'price: 0.05 CCD per call' },
        { kind: 'note', text: 'pay-to: X402_PAY_TO_ADDRESS' },
        { kind: 'note', text: 'network: Concordium Testnet' },
      ],
      anonymous: [
        { kind: 'note', text: 'challenge not issued: caller was rejected at the gate' },
      ],
    },
  },
  {
    id: 'settle',
    label: 'Settlement and unlock',
    summary: 'The agent settles through @x402/concordium. The receipt is verified, the tool runs, and the event is logged.',
    trace: {
      verified: [
        { kind: 'request', text: 'retry with x402 payment receipt' },
        { kind: 'check', text: 'receipt verified via x402 facilitator', passed: true },
        { kind: 'response', text: '200 OK  tool executed' },
        { kind: 'note', text: 'event appended to the audit ledger' },
      ],
      anonymous: [
        { kind: 'note', text: 'not reached: no payment challenge was issued' },
      ],
    },
  },
]

export const features = [
  {
    title: 'Drop-in gating middleware',
    tag: '@trustgate402/core',
    body: 'Wrap any Express API, A2A endpoint, or MCP tool with one call. Policies cover human-backed status, minimum age, jurisdiction, and spend caps.',
  },
  {
    title: 'Zero-PII identity checks',
    tag: 'Concordium ID',
    body: 'The gateway verifies zero-knowledge predicates. Merchants learn that a predicate holds, and never receive the underlying identity data.',
  },
  {
    title: 'Accountable agent cards',
    tag: 'ERC-8004 / CIS-8004',
    body: 'Agent cards link to Concordium owner commitments, so every agent traces back to a verifiable, accountable owner.',
  },
  {
    title: 'Per-call micropayments',
    tag: 'x402',
    body: 'HTTP 402 challenges settle each call through @x402/concordium, with sponsored gas so agents can pay without friction.',
  },
  {
    title: 'Protocol trace inspector',
    tag: 'apps/web',
    body: 'The Studio shows every request, check, and response in order, so operators can see exactly why a call was allowed or dropped.',
  },
  {
    title: 'Accountability audit ledger',
    tag: 'Live ledger',
    body: 'Each verified call is appended to a live audit ledger tied to its agent card, giving regulators and merchants a record to review.',
  },
]

export const stackLayers = [
  {
    title: 'Concordium ID',
    subtitle: 'Verify and access',
    body: 'Verifies zero-knowledge identity predicates (human-backed, age 21+, allowed jurisdiction, non-sanctioned) at the API and MCP gateway. No PII is collected or stored.',
  },
  {
    title: 'Agent registry',
    subtitle: 'Verified by Concordium badge',
    body: 'ERC-8004 and CIS-8004 agent cards linked to Concordium owner commitments, spend-cap policies, and ZK badges minted in Web Studio.',
  },
  {
    title: 'x402 payments',
    subtitle: '@x402/concordium',
    body: 'Connects to Concordium Testnet gRPC and the x402 facilitator for per-call micropayments, with sponsored gas for frictionless agent use.',
  },
]

export const packages = [
  {
    name: 'packages/core',
    pkg: '@trustgate402/core',
    description: 'Reusable TypeScript SDK for any API or MCP server: the ERC-8004 registry and validator, the ZK badge verifier, the x402 engine, and drop-in middleware.',
  },
  {
    name: 'apps/api',
    pkg: '@trustgate402/api',
    description: 'Express API with A2A discovery at /.well-known/agent.json, three gated reference services (AlphaPulse, CompliCart, AuditSentinel), and a stdio MCP server.',
  },
  {
    name: 'apps/web',
    pkg: '@trustgate402/web',
    description: 'Split-screen Studio with a protocol trace inspector, agent card and ZK badge minting, and a live accountability audit ledger.',
  },
]

export const gatingSnippet = `// 1. Gate any Express API or A2A endpoint
import { createTrustGateMiddleware, guardMcpTool } from '@trustgate402/core';

app.use('/api/complicart', createTrustGateMiddleware({
  requireHumanBacked: true,
  minAge: 21,
  allowedJurisdictions: ['EU', 'US', 'JO'],
  priceCcd: '0.05',
  payTo: process.env.X402_PAY_TO_ADDRESS,
}));

// 2. Or wrap any MCP tool with one call
const protectedTool = guardMcpTool(myMcpTool, policy);`

export const setupSteps = [
  'npm install && npm run build',
  'npm test runs the automated protocol test suite',
  'npm run dev starts the Studio on :5173 and the API on :4020',
  'Set CONCORDIUM_MODE=testnet in .env to settle live on Concordium Testnet',
]

export const roadmapPhases = [
  {
    timeframe: 'Weeks 1 to 4',
    title: 'Mainnet and security',
    items: [
      'Migrate from Testnet gRPC and facilitator to Concordium Mainnet',
      'Audit ERC-8004 and CIS-8004 validation and add x402 replay protection',
      'Implement on-chain agent card revocation checks',
    ],
  },
  {
    timeframe: 'Months 2 to 3',
    title: 'SDKs and persistence',
    items: [
      'Publish @trustgate402/core to npm and a Python SDK (FastAPI and LangChain)',
      'Add PostgreSQL or Redis persistence for the accountability audit ledger',
      'Launch a hosted operator console for policy and spend-cap management',
    ],
  },
  {
    timeframe: 'Months 3 to 6',
    title: 'Ecosystem adoption',
    items: [
      'Onboard MCP server providers and paid A2A tool marketplaces',
      'Partner with regulated APIs and e-commerce, such as CompliCart and AlphaPulse',
      'Enable enterprise agent fleets with verifiable human accountability',
    ],
  },
]
