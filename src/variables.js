const NAMES = { clip: 'Last Clip', command: 'Last Command', status: 'Status', mode: 'Mode' }

export function getVariableDefinitions(channels) {
	return Object.fromEntries(
		channels.flatMap((channel) =>
			Object.entries(NAMES).map(([key, name]) => [
				`channel_${channel.toLowerCase()}_${key}`,
				{ name: `Channel ${channel} ${name}` },
			]),
		),
	)
}

export function getVariableValues(channel, state) {
	return Object.fromEntries(Object.keys(NAMES).map((key) => [`channel_${channel.toLowerCase()}_${key}`, state[key]]))
}
