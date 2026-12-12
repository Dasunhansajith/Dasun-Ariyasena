import azureCert from '../assets/certificates/azure-fundamentals-simplilearn.jpg'
import awsCert from '../assets/certificates/cert-aws-technical-support.jpg'
import courseraGoogleAiCert from '../assets/certificates/cert-coursera-HNMFLFL81S45.jpg'
import courseraMetaFeCert from '../assets/certificates/cert-coursera-R1PR9BB0G09I.jpg'
import googleCloudGenAiCert from '../assets/certificates/cert-google-cloud-ai.jpg'
import simplilearnAiCert from '../assets/certificates/cert-simplilearn-7703906.jpg'
import sliitAiStage1Cert from '../assets/certificates/cert-sliit-ai-stage-1.jpg'
import sliitAiStage2Cert from '../assets/certificates/cert-sliit-ai-stage-2.jpg'
import uomWebDesignCert from '../assets/certificates/cert-uom-web-design.jpg'
import whatIsGenAiCert from '../assets/certificates/cert-what-is-generative-ai.jpg'
import copilotStudioCert from '../assets/certificates/copilot-studio-mlsa.jpg'
import promptEngCopilotCert from '../assets/certificates/prompt-engineering-github-copilot.jpg'

export type CertCategory = 'AI & ML' | 'Cloud & DevOps' | 'Web & Engineering'

export interface CertificateItem {
  id: string
  index: string
  title: string
  issuer: string
  date: string
  credentialId?: string
  verifyUrl?: string
  category: CertCategory
  image: string
}

export const CERT_CATEGORIES: readonly CertCategory[] = [
  'AI & ML',
  'Cloud & DevOps',
  'Web & Engineering',
] as const

export const CERTIFICATES: readonly CertificateItem[] = [
  {
    id: 'sliit-ai-stage-1',
    index: '01',
    title: 'AI/ML Engineer – Stage 1',
    issuer: 'SLIIT (Faculty of Computing)',
    date: 'Jan 2025',
    credentialId: 'dxribympao',
    category: 'AI & ML',
    image: sliitAiStage1Cert,
  },
  {
    id: 'sliit-ai-stage-2',
    index: '02',
    title: 'AI/ML Engineer – Stage 2',
    issuer: 'SLIIT (Faculty of Computing)',
    date: 'Jan 2025',
    credentialId: '08scrl5mvg',
    category: 'AI & ML',
    image: sliitAiStage2Cert,
  },
  {
    id: 'google-ai-essentials',
    index: '03',
    title: 'Google AI Essentials',
    issuer: 'Google · Coursera',
    date: 'Jan 2025',
    credentialId: 'HNMFLFL81S45',
    verifyUrl: 'https://coursera.org/verify/HNMFLFL81S45',
    category: 'AI & ML',
    image: courseraGoogleAiCert,
  },
  {
    id: 'meta-frontend-dev',
    index: '04',
    title: 'Introduction to Front-End Development',
    issuer: 'Meta · Coursera',
    date: 'Jan 2025',
    credentialId: 'R1PR9BB0G09I',
    verifyUrl: 'https://coursera.org/verify/R1PR9BB0G09I',
    category: 'Web & Engineering',
    image: courseraMetaFeCert,
  },
  {
    id: 'azure-fundamentals',
    index: '05',
    title: 'Azure Fundamentals',
    issuer: 'Simplilearn SkillUP',
    date: 'Jan 2025',
    credentialId: '7779262',
    category: 'Cloud & DevOps',
    image: azureCert,
  },
  {
    id: 'aws-technical-essentials',
    index: '06',
    title: 'The AWS Technical Essentials',
    issuer: 'Simplilearn SkillUP',
    date: 'Jan 2025',
    credentialId: '7777130',
    category: 'Cloud & DevOps',
    image: awsCert,
  },
  {
    id: 'prompt-engineering-copilot',
    index: '07',
    title: 'Introduction to Prompt Engineering with GitHub Copilot',
    issuer: 'Microsoft · Simplilearn SkillUP',
    date: 'Jul 2025',
    category: 'AI & ML',
    image: promptEngCopilotCert,
  },
  {
    id: 'copilot-studio-mlsa',
    index: '08',
    title: 'Create an Agent with Copilot Studio',
    issuer: 'Microsoft Learn Student Ambassador',
    date: '2025',
    category: 'AI & ML',
    image: copilotStudioCert,
  },
  {
    id: 'google-cloud-gen-ai',
    index: '09',
    title: 'Introduction to Generative AI',
    issuer: 'Google Cloud · Simplilearn SkillUP',
    date: 'Dec 2024',
    credentialId: '7709620',
    category: 'AI & ML',
    image: googleCloudGenAiCert,
  },
  {
    id: 'linkedin-what-is-gen-ai',
    index: '10',
    title: 'What Is Generative AI?',
    issuer: 'LinkedIn Learning',
    date: 'Dec 2024',
    category: 'AI & ML',
    image: whatIsGenAiCert,
  },
  {
    id: 'simplilearn-intro-ai',
    index: '11',
    title: 'Introduction to Artificial Intelligence',
    issuer: 'Simplilearn SkillUP',
    date: 'Dec 2024',
    credentialId: '7703906',
    category: 'AI & ML',
    image: simplilearnAiCert,
  },
  {
    id: 'uom-web-design',
    index: '12',
    title: 'Web Design for Beginners',
    issuer: 'University of Moratuwa (CODL)',
    date: 'E-Certificate',
    credentialId: 'N1JrAHAtWO',
    verifyUrl: 'https://open.uom.lk/verify',
    category: 'Web & Engineering',
    image: uomWebDesignCert,
  },
] as const
