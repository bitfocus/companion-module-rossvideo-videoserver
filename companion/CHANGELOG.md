# Changelog

All notable changes to this module are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this module uses [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [2.0.0]

Requires Companion 5.1 or later. Existing buttons keep working.

### Added

- Clip names, timecodes, numbers and custom commands can contain variables.
- Hostnames can be used as the address.

### Changed

- Moved to the current Companion module API.
- Jog sends its amount as `20f` instead of `20F`, as in Ross Video's command list.

### Fixed

- Variables and the Channel Status feedback now update when a command is sent.
- Play Channel sets the channel status to playing.
- The ready-made Play and Stop buttons are available.

## [1.1.0]

- Last release for Companion 2.
