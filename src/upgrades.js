import { DEFAULT_CHANNELS, DEFAULT_PORT, MAX_CHANNELS } from './config.js'

const NUMBERS = { jog: 'amount', angle: 'angle' }

// Companion counts how many of these have run, so only ever append to this list
export const UpgradeScripts = [
	// 2.0.0: these numbers were text
	(_context, { config, actions }) => {
		const result = { updatedConfig: null, updatedActions: [], updatedFeedbacks: [] }
		if (config && (typeof config.port !== 'number' || typeof config.channels !== 'number')) {
			const channels = parseInt(config.channels)
			config.port = Number(config.port) || DEFAULT_PORT
			config.channels = channels > 0 ? Math.min(channels, MAX_CHANNELS) : DEFAULT_CHANNELS
			result.updatedConfig = config
		}
		for (const action of actions) {
			const option = action.options[NUMBERS[action.actionId]]
			if (typeof option?.value !== 'string' || option.isExpression || !/^\s*\d+\s*$/.test(option.value)) continue
			option.value = Number(option.value)
			result.updatedActions.push(action)
		}
		return result
	},
]
