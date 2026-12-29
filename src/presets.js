import { combineRgb } from '@companion-module/base'
import { ACTIVE_STYLE } from './feedbacks.js'

const channel = { isExpression: true, value: '$(local:channel)' }

export function getPresets(channels) {
	const preset = (name, text, actionId, status) => ({
		type: 'simple',
		name,
		style: {
			text: `${text}\\n$(local:channel)`,
			size: 18,
			color: combineRgb(255, 255, 255),
			bgcolor: combineRgb(0, 0, 0),
		},
		steps: [{ down: [{ actionId, options: { channel } }], up: [] }],
		feedbacks: [{ feedbackId: 'channelStatus', options: { channel, option: status }, style: ACTIVE_STYLE }],
		localVariables: [{ variableType: 'simple', variableName: 'channel', startupValue: channels[0] }],
	})
	const presets = {
		play: preset('Play', 'PLAY', 'play', 'playing'),
		stop: preset('Stop', 'STOP', 'stop', 'stopped'),
	}
	const templateValues = channels.map((value) => ({ name: `Channel ${value}`, value }))
	return {
		presets,
		structure: [
			{
				id: 'channels',
				name: 'Channel Status',
				definitions: Object.entries(presets).map(([presetId, { name }]) => ({
					id: presetId,
					name,
					type: 'template',
					presetId,
					templateVariableName: 'channel',
					templateValues,
				})),
			},
		],
	}
}
