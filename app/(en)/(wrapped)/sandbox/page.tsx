import { SandboxPage, sandboxMetadata } from '@/components/pages/sandbox'

export const metadata = sandboxMetadata('en')

export default function Page() {
  return <SandboxPage locale="en" />
}
