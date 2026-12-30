import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs))
}

// Number of forks shown per page in the Recent Forks list
export const RECENT_FORKS_PER_PAGE = 6
