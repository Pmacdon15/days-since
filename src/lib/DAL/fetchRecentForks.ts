import { cacheLife, cacheTag } from 'next/cache'
import type { Fork, RecentForksResult } from '../types/types'
import { RECENT_FORKS_PER_PAGE as PER_PAGE } from '../utils'

export async function getRecentForks({
	page = 1,
}: {
	page?: number | undefined
}): Promise<RecentForksResult> {
	'use cache'
	cacheTag(`recent-forks-page-${page}`)
	cacheLife('hours')
	try {
		const response = await fetch(
			`https://api.github.com/repos/microsoft/vscode/forks?sort=newest&per_page=${PER_PAGE}&page=${page}`,
			{
				headers: {
					Accept: 'application/vnd.github.v3+json',
					'User-Agent': 'days-since-vscode-fork',
				},
			},
		)

		if (!response.ok) {
			throw new Error(`GitHub API error: ${response.status}`)
		}

		const forks: Fork[] = await response.json()
		// GitHub sends a Link header with rel="next" when another page exists
		const hasNextPage =
			response.headers.get('link')?.includes('rel="next"') ?? false

		return { forks: forks ?? [], page, hasNextPage }
	} catch (error) {
		console.error('Error fetching recent forks:', error)
		return { forks: [], page: 1, hasNextPage: false }
	}
}
