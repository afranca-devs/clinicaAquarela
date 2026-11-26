import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function unificarClasses(...entradas: ClassValue[]) {
  return twMerge(clsx(entradas))
}

export const cn = unificarClasses
