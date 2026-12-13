import { SandboxPage, sandboxMetadata } from '@/components/pages/sandbox'

export const metadata = sandboxMetadata('zh')

export default function Page() {
  return <SandboxPage locale="zh" />
}
