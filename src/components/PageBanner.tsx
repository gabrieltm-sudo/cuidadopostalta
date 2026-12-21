import type { ReactNode } from 'react'

export default function PageBanner({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <h2
      id={id}
      className="scroll-mt-24 bg-[#003366] px-4 py-3 text-base font-bold text-white sm:text-lg"
    >
      {children}
    </h2>
  )
}
