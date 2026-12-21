import type { ReactNode } from 'react'

type SectionProps = {
  title: string
  id?: string
  wide?: boolean
  children: ReactNode
}

export default function Section({ title, id, wide = false, children }: SectionProps) {
  return (
    <section
      id={id}
      className={`scroll-mt-24 border-2 border-gray-200 bg-white p-6 ${wide ? 'md:col-span-2' : ''}`}
    >
      <h3 className="mb-4 border-b-2 border-[#003366] pb-2 text-xl font-bold text-[#003366]">{title}</h3>
      {children}
    </section>
  )
}
