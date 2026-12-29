export const DEFAULT_PORT = 7788
export const DEFAULT_CHANNELS = 4
export const MAX_CHANNELS = 26

export function getConfigFields() {
	return [
		{
			type: 'textinput',
			id: 'host',
			label: 'Address of the server',
			width: 6,
			default: '',
			minLength: 1,
		},
		{
			type: 'number',
			id: 'port',
			label: 'Port',
			width: 3,
			default: DEFAULT_PORT,
			min: 1,
			max: 65535,
		},
		{
			type: 'number',
			id: 'channels',
			label: 'Number of channels',
			width: 3,
			default: DEFAULT_CHANNELS,
			min: 1,
			max: MAX_CHANNELS,
		},
	]
}
