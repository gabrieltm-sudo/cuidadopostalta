import type { ReactNode } from 'react'

type AlertProps = {
  variant?: 'danger' | 'info'
  wide?: boolean
  className?: string
  children: ReactNode
}

const styles = {
  danger: 'border-2 border-red-300 bg-red-50 text-red-800 font-bold',
  info: 'border border-blue-200 bg-blue-50 text-blue-800 font-medium text-sm',
}

export default function Alert({ variant = 'danger', wide = false, className = '', children }: AlertProps) {
  return (
    <p
      role="note"
      className={`rounded p-4 ${styles[variant]} ${wide ? 'md:col-span-2' : ''} ${className}`}
    >
      {children}
    </p>
  )
}
