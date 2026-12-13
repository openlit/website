import WrappedLayout from '@/components/shell/wrapped-layout'

export default function Layout({ children }: { children: React.ReactNode }) {
  return <WrappedLayout locale="en">{children}</WrappedLayout>
}
