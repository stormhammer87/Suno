# vCISO Platform

> AI-Powered Virtual Chief Information Security Officer for Startups and SMBs

A comprehensive cybersecurity compliance platform that provides AI-powered tools for policy generation, compliance management, incident response, and expert security guidance.

## Features

### 1. Policy Generator
- AI-powered security policy generation
- 12+ policy categories including:
  - Data Protection and Privacy
  - Access Control
  - Incident Response
  - Business Continuity
  - Encryption
  - And more...
- Customizable based on industry and specific requirements
- Export policies for immediate use

### 2. Compliance Checklists
- Pre-built compliance frameworks:
  - **SOC 2** - Trust Services Criteria
  - **HIPAA** - Healthcare data protection
  - **GDPR** - European data privacy
  - **ISO 27001** - Information security management
- Track compliance progress
- Document evidence and notes
- Priority-based requirements

### 3. Incident Response Playbooks
- Ready-to-use playbooks for common security incidents:
  - Data Breach Response
  - Ransomware Attack
  - Phishing Attack
  - DDoS Attack
  - Insider Threat
- Step-by-step response procedures
- Roles and responsibilities
- Interactive checklists

### 4. Compliance Gap Analysis
- AI-powered compliance assessment
- Identifies security gaps and weaknesses
- Prioritized recommendations
- Implementation roadmap
- Framework-specific guidance

### 5. AI vCISO Assistant
- 24/7 expert security guidance
- Conversational AI powered by Claude
- Deep knowledge of:
  - Security frameworks and standards
  - Compliance requirements
  - Risk management
  - Security architecture
  - Incident response
  - Cloud security

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React, TypeScript
- **Styling**: Tailwind CSS, shadcn/ui components
- **Database**: PostgreSQL with Prisma ORM
- **AI**: Anthropic Claude API (Claude 3.5 Sonnet)
- **Deployment**: Vercel-ready

## Prerequisites

- Node.js 18+ and npm/yarn
- PostgreSQL database
- Anthropic API key ([Get one here](https://console.anthropic.com/))

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Suno
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```

   Edit `.env` and add your configuration:
   ```env
   # Database
   DATABASE_URL="postgresql://user:password@localhost:5432/vciso_db"

   # Anthropic API Key for AI vCISO Assistant
   ANTHROPIC_API_KEY="your_anthropic_api_key_here"
   ```

4. **Set up the database**
   ```bash
   # Generate Prisma client
   npm run db:generate

   # Push schema to database
   npm run db:push
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open the application**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
Suno/
├── app/
│   ├── api/                    # API routes
│   │   ├── chat/              # AI vCISO chat endpoint
│   │   ├── gap-analysis/      # Gap analysis generation
│   │   └── policies/          # Policy generation
│   ├── dashboard/             # Dashboard pages
│   │   ├── chat/              # AI Assistant interface
│   │   ├── compliance/        # Compliance checklists
│   │   ├── gap-analysis/      # Gap analysis tool
│   │   ├── incidents/         # Incident response playbooks
│   │   └── policies/          # Policy generator
│   ├── globals.css            # Global styles
│   ├── layout.tsx             # Root layout
│   └── page.tsx               # Landing page
├── components/
│   └── ui/                    # Reusable UI components
├── lib/
│   ├── anthropic.ts           # Claude AI integration
│   ├── compliance-data.ts     # Compliance framework data
│   ├── incident-playbooks.ts  # Incident response playbooks
│   ├── prisma.ts              # Prisma client
│   └── utils.ts               # Utility functions
├── prisma/
│   └── schema.prisma          # Database schema
└── README.md
```

## Database Schema

The platform uses the following main models:

- **User** - User accounts and profiles
- **Policy** - Generated security policies
- **ComplianceCheck** - Compliance checklist items
- **Incident** - Security incidents
- **IncidentPlaybook** - Predefined response playbooks
- **GapAnalysis** - Compliance gap analysis results
- **ChatConversation** - AI assistant conversations
- **ChatMessage** - Individual chat messages

## Usage Guide

### Generating Security Policies

1. Navigate to **Policy Generator**
2. Select a policy category (e.g., "Data Protection and Privacy")
3. Enter your company details and specific requirements
4. Click "Generate Policy"
5. Review and download the generated policy

### Tracking Compliance

1. Go to **Compliance Checklists**
2. Select your target framework (SOC2, HIPAA, GDPR, or ISO27001)
3. Review each requirement
4. Check off completed items
5. Add evidence and notes
6. Track your progress percentage

### Using Incident Response Playbooks

1. Visit **Incident Response**
2. Select the appropriate playbook for your incident type
3. Follow the step-by-step procedures
4. Review roles and responsibilities
5. Use the checklist to track progress

### Running Gap Analysis

1. Open **Gap Analysis**
2. Select your compliance framework
3. Provide company size and industry
4. Describe your current security controls
5. Review the AI-generated analysis and recommendations

### Chatting with the vCISO

1. Access **AI vCISO Assistant**
2. Ask security-related questions
3. Get expert guidance on:
   - Security strategy
   - Compliance requirements
   - Incident response
   - Risk management
   - Security architecture

## API Endpoints

### POST /api/policies/generate
Generate a security policy using AI.

**Request:**
```json
{
  "category": "Data Protection",
  "companyName": "Acme Inc",
  "industry": "SaaS",
  "specificRequirements": "GDPR compliance required"
}
```

### POST /api/gap-analysis/generate
Generate a compliance gap analysis.

**Request:**
```json
{
  "framework": "SOC2",
  "companySize": "11-50 employees",
  "industry": "FinTech",
  "currentControls": "Basic firewall, antivirus..."
}
```

### POST /api/chat
Chat with the AI vCISO assistant.

**Request:**
```json
{
  "messages": [
    { "role": "user", "content": "What is SOC2?" }
  ]
}
```

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run db:generate` - Generate Prisma client
- `npm run db:push` - Push schema to database
- `npm run db:studio` - Open Prisma Studio

### Adding New Features

1. **New Compliance Framework**: Update `lib/compliance-data.ts`
2. **New Incident Playbook**: Add to `lib/incident-playbooks.ts`
3. **New Policy Category**: Update the POLICY_CATEGORIES array in the policy generator

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import the project in Vercel
3. Add environment variables:
   - `DATABASE_URL`
   - `ANTHROPIC_API_KEY`
4. Deploy

### Database Setup for Production

Use a managed PostgreSQL service like:
- [Supabase](https://supabase.com/)
- [Neon](https://neon.tech/)
- [Railway](https://railway.app/)

## Security Considerations

- Never commit your `.env` file
- Use strong database passwords
- Rotate API keys regularly
- Enable HTTPS in production
- Implement rate limiting for API endpoints
- Add authentication for production use
- Regular security audits

## Roadmap

- [ ] User authentication and multi-user support
- [ ] PDF/DOCX export for policies and reports
- [ ] Email notifications for compliance deadlines
- [ ] Integration with security tools (SIEM, vulnerability scanners)
- [ ] Automated compliance monitoring
- [ ] Risk register management
- [ ] Vendor risk assessment module
- [ ] Security awareness training tracker

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License.

## Support

For support, please open an issue in the repository or contact the development team.

## Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- AI powered by [Anthropic Claude](https://www.anthropic.com/)
- UI components from [shadcn/ui](https://ui.shadcn.com/)
- Icons from [Lucide](https://lucide.dev/)

---

**Disclaimer**: This platform provides guidance and templates for cybersecurity compliance. Always consult with legal and compliance professionals for specific regulatory requirements.
