# Ross Video Server

Controls Ross Video Mira, Tria and Kiva video servers over RossTalk.

## Setup

Enter the address of the server and its number of channels. The servers accept RossTalk commands on port 7788 by default.

## Actions

- Cue a clip, or cue it at a timecode
- Play a channel, or load a clip and play it, from the start or from a timecode
- Stop or eject a channel
- Go to a timecode
- Jog backwards or forwards by a number of frames
- Set the clip repeat mode
- Set the camera angle
- Send a custom RossTalk command

Clip names, timecodes and custom commands can contain variables.
Clip names include the folder when the clip is in a subfolder of the server's video folder, for example `\news\report.clip`.

## Variables

For each channel, for example channel A:

| Variable            | Value                             |
| ------------------- | --------------------------------- |
| `channel_a_clip`    | Last clip loaded                  |
| `channel_a_command` | Last command sent                 |
| `channel_a_status`  | `playing`, `stopped` or `ejected` |
| `channel_a_mode`    | Last repeat mode set              |

## Feedback

**Channel Status** is active while a channel is playing, stopped or ejected.

## Limits

RossTalk doesn't report the state of the server.
The variables and the feedback follow the commands sent from this connection, so they don't notice when a clip ends or when somebody else operates the server.
Custom commands don't change them.
