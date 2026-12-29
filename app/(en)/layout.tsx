import { RootHtml } from 'app/root-html'

export { metadata, viewport } from 'app/root-html'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <RootHtml locale="en">{children}</RootHtml>
}
