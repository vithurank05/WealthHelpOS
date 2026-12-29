
import { Construction } from 'lucide-react'

interface PlaceholderPageProps {
  title: string
}

export function PlaceholderPage({
  title,
}: PlaceholderPageProps) {
  return (
    <section className="flex min-h-[65vh] flex-col items-center justify-center text-center">

      <div className="mb-6 rounded-2xl bg-primary/10 p-5 text-primary">
        <Construction size={32} />
      </div>

      <h1 className="text-3xl font-bold">
        {title}
      </h1>

      <p className="mt-3 max-w-md text-muted">
        This feature is currently under development
        and will be available in a future release.
      </p>

    </section>
  )
}
