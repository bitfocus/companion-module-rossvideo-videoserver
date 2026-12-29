import { InstanceBase } from '@companion-module/base'
import { getActions } from './actions.js'
import { DEFAULT_CHANNELS, DEFAULT_PORT, getConfigFields } from './config.js'
import { getFeedbacks } from './feedbacks.js'
import { getPresets } from './presets.js'
import { UpgradeScripts } from './upgrades.js'
import { getVariableDefinitions, getVariableValues } from './variables.js'
import { VideoServer, channelNames } from './videoServer.js'

export { UpgradeScripts }

export default class VideoServerInstance extends InstanceBase {
	/** @type {VideoServer | undefined} */
	device

	async init(config) {
		await this.configUpdated(config)
	}

	async configUpdated(config) {
		await this.destroy()
		const channels = channelNames(config.channels || DEFAULT_CHANNELS)
		this.setActionDefinitions(getActions(this, channels))
		this.setFeedbackDefinitions(getFeedbacks(this, channels))
		this.setVariableDefinitions(getVariableDefinitions(channels))
		const { structure, presets } = getPresets(channels)
		this.setPresetDefinitions(structure, presets)

		this.device = new VideoServer(
			{ host: config.host, port: config.port || DEFAULT_PORT, channels },
			{
				onStatus: (status, message) => this.updateStatus(status, message),
				onLog: (level, message) => this.log(level, message),
				onChannel: (channel) => {
					this.setVariableValues(getVariableValues(channel, this.device.channels[channel]))
					this.checkFeedbacks('channelStatus')
				},
			},
		)
		for (const [channel, state] of Object.entries(this.device.channels))
			this.setVariableValues(getVariableValues(channel, state))
		this.checkFeedbacks('channelStatus')
	}

	async destroy() {
		this.device?.destroy()
		this.device = undefined
	}

	getConfigFields() {
		return getConfigFields()
	}
}
