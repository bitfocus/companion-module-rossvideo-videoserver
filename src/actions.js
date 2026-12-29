export const channelField = (channels) => ({
	type: 'dropdown',
	id: 'channel',
	label: 'Channel',
	default: channels[0],
	choices: channels.map((id) => ({ id, label: `Channel ${id}` })),
})

export function getActions(instance, channels) {
	const channel = channelField(channels)
	const clip = {
		type: 'textinput',
		id: 'clip',
		label: 'Clip name',
		description:
			'Include the folder if the clip is in a subfolder of the video folder, for example \\news\\report.clip',
		default: '',
		useVariables: true,
	}
	const timecode = {
		type: 'textinput',
		id: 'timecode',
		label: 'Timecode',
		description: 'HH,MM,SS,FF',
		default: '00,00,00,00',
		useVariables: true,
	}
	const action = (name, options, run) => ({
		name,
		options,
		callback: ({ options }) => instance.device && run(instance.device, options),
	})

	return {
		cue: action('Cue Clip into Channel', [channel, clip], (device, o) => device.cue(o.channel, o.clip)),
		cueTimecode: action('Cue Clip into Channel at Timecode Position', [channel, clip, timecode], (device, o) =>
			device.cue(o.channel, o.clip, o.timecode),
		),
		play: action('Play Channel', [channel], (device, o) => device.play(o.channel)),
		playClip: action('Load Clip and Play Channel', [channel, clip], (device, o) => device.play(o.channel, o.clip)),
		playClipTimecode: action(
			'Load Clip and Play Channel at Timecode Position',
			[channel, clip, timecode],
			(device, o) => device.play(o.channel, o.clip, o.timecode),
		),
		stop: action('Stop Channel', [channel], (device, o) => device.stop(o.channel)),
		gotoTimecode: action('Go To Timecode Position in Channel', [channel, timecode], (device, o) =>
			device.goTo(o.channel, o.timecode),
		),
		jog: action(
			'Jog Backwards/Forwards by amount in Channel',
			[
				channel,
				{
					type: 'dropdown',
					id: 'direction',
					label: 'Direction',
					default: '-',
					choices: [
						{ id: '-', label: 'Backwards (Reverse)' },
						{ id: '', label: 'Forward' },
					],
					disableAutoExpression: true,
				},
				{ type: 'number', id: 'amount', label: 'Amount in frames', default: 20, min: 0, max: 1_000_000 },
			],
			(device, o) => device.jog(o.channel, o.direction === '-' ? -o.amount : o.amount),
		),
		loop: action(
			'Set the clip repeat mode for Channel',
			[
				channel,
				{
					type: 'dropdown',
					id: 'mode',
					label: 'Mode',
					default: 'off',
					choices: [
						{ id: 'off', label: 'Off' },
						{ id: 'loop', label: 'Loop' },
						{ id: 'loop-to', label: 'Loop To' },
						{ id: 'ping-pong', label: 'Ping Pong' },
						{ id: 'ping-pong-to', label: 'Ping Pong To' },
					],
				},
			],
			(device, o) => device.setLoopMode(o.channel, o.mode),
		),
		angle: action(
			'Set Camera Angle into Channel',
			[channel, { type: 'number', id: 'angle', label: 'Angle number', default: 1, min: 0, max: 999 }],
			(device, o) => device.setAngle(o.channel, o.angle),
		),
		eject: action('Eject Channel', [channel], (device, o) => device.eject(o.channel)),
		custom: action(
			'Send Custom RossTalk Command',
			[{ type: 'textinput', id: 'command', label: 'Command', default: '', useVariables: true }],
			(device, o) => device.send(o.command),
		),
	}
}
