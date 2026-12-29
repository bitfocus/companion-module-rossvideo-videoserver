import { InstanceStatus, TCPHelper } from '@companion-module/base'

export const channelNames = (count) => Array.from({ length: count }, (_, i) => String.fromCharCode(65 + i))

/** Uses RossTalk. The server doesn't report anything back, so the state is what this connection last sent. */
export class VideoServer {
	/** @type {Record<string, { clip: string, command: string, status: string, mode: string }>} */
	channels

	#tcp
	#events

	/**
	 * @param {{ host: string, port: number, channels: string[] }} options
	 * @param {{ onStatus: Function, onLog: Function, onChannel: Function }} events
	 */
	constructor({ host, port, channels }, events) {
		this.#events = events
		this.channels = Object.fromEntries(channels.map((name) => [name, { clip: '', command: '', status: '', mode: '' }]))
		if (!host) {
			events.onStatus(InstanceStatus.BadConfig, 'Enter the address of the server')
			return
		}
		events.onStatus(InstanceStatus.Connecting)
		this.#tcp = new TCPHelper(host, port)
		this.#tcp.on('status_change', (status, message) => events.onStatus(status, message))
		this.#tcp.on('error', (err) => events.onStatus(InstanceStatus.ConnectionFailure, err.message))
	}

	destroy() {
		this.#tcp?.destroy()
	}

	cue(channel, clip, timecode) {
		this.#control('CUE', channel, [clip, timecode], { clip })
	}

	play(channel, clip, timecode) {
		this.#control('PLAY', channel, [clip, timecode], { status: 'playing', ...(clip === undefined ? {} : { clip }) })
	}

	stop(channel) {
		this.#control('STOP', channel, [], { status: 'stopped' })
	}

	goTo(channel, timecode) {
		this.#control('GOTO', channel, [timecode])
	}

	/** @param {number} frames negative to jog backwards */
	jog(channel, frames) {
		this.#control('JOG', channel, [`${frames}f`])
	}

	setLoopMode(channel, mode) {
		this.#control('LOOP', channel, [mode], { mode })
	}

	setAngle(channel, angle) {
		this.#control('ANGLE', channel, [angle])
	}

	eject(channel) {
		this.#control('EJECT', channel, [], { status: 'ejected' })
	}

	send(command) {
		if (!this.#tcp?.isConnected) {
			this.#events.onLog('warn', `Not connected, so this was not sent: ${command}`)
			return false
		}
		this.#tcp.sendAsync(`${command}\r\n`).catch((err) => this.#events.onLog('warn', `Command failed: ${err.message}`))
		return true
	}

	#control(verb, channel, parameters, changes) {
		const command = `${verb} ${[channel, ...parameters.filter((p) => p !== undefined)].join(':')}`
		if (!this.send(command) || !this.channels[channel]) return
		Object.assign(this.channels[channel], { command }, changes)
		this.#events.onChannel(channel)
	}
}
