import { combineRgb } from '@companion-module/base'
import { channelField } from './actions.js'

export const ACTIVE_STYLE = { color: combineRgb(255, 255, 255), bgcolor: combineRgb(255, 0, 0) }

export function getFeedbacks(instance, channels) {
	return {
		channelStatus: {
			type: 'boolean',
			name: 'Channel Status',
			description: 'Follows the commands sent from this connection. The server does not report its own status.',
			defaultStyle: ACTIVE_STYLE,
			options: [
				channelField(channels),
				{
					type: 'dropdown',
					id: 'option',
					label: 'Status',
					default: 'playing',
					choices: [
						{ id: 'playing', label: 'Playing' },
						{ id: 'stopped', label: 'Stopped' },
						{ id: 'ejected', label: 'Ejected' },
					],
				},
			],
			callback: ({ options }) => instance.device?.channels[options.channel]?.status === options.option,
		},
	}
}
