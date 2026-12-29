import assert from 'node:assert/strict'
import { test } from 'node:test'
import { UpgradeScripts } from '../src/upgrades.js'

const value = (v) => ({ isExpression: false, value: v })
const upgrade = (config, actions = []) => UpgradeScripts[0]({ currentConfig: {} }, { config, actions, feedbacks: [] })

test('text settings become numbers', () => {
	const convert = (config) => upgrade(config).updatedConfig
	assert.deepEqual(convert({ port: '7789', channels: '2' }), { port: 7789, channels: 2 })
	assert.deepEqual(convert({ channels: '0' }), { port: 7788, channels: 4 })
	assert.deepEqual(convert({ port: '', channels: '99' }), { port: 7788, channels: 26 })
	assert.equal(convert({ port: 7788, channels: 4 }), null)
})

test('text numbers in actions become numbers', () => {
	const { updatedActions } = upgrade(null, [
		{ actionId: 'jog', options: { channel: value('A'), amount: value('20') } },
		{ actionId: 'angle', options: { angle: value('') } },
		{ actionId: 'cue', options: { clip: value('12') } },
	])
	assert.deepEqual(updatedActions, [{ actionId: 'jog', options: { channel: value('A'), amount: value(20) } }])
})
