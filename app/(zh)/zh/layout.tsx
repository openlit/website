import { RootHtml } from 'app/root-html'
import WrappedLayout from '@/components/shell/wrapped-layout'

export { metadata, viewport } from 'app/root-html'

export default function ZhRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <RootHtml locale="zh">
      <WrappedLayout locale="zh">{children}</WrappedLayout>
    </RootHtml>
  )
}
