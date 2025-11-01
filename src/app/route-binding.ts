import type { ParameterMeta } from '../metadata'

export type RouteBinding = {
	route: string
	// biome-ignore lint/complexity/noBannedTypes: tiny change
	action: Function
	parameters: ParameterMeta[]
}
