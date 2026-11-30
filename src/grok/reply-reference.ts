/**
 * Discord message type for a user reply.
 * Pins, context-menu commands, thread starters, poll results, and forwards
 * also carry `message_reference`, but they are not replies.
 * @see https://discord.com/developers/docs/resources/message#message-types
 */
const REPLY_MESSAGE_TYPE = 19

/**
 * True when this message is a Discord reply. Anything else with a reference
 * (a pin notification, an Ask Cyan / Draw invocation, a forward) must not
 * start a chat.
 */
export function isReplyMessage(messageType: number | null | undefined): boolean {
    return messageType === REPLY_MESSAGE_TYPE
}

/**
 * True when a reply reference stays in the channel the user invoked the bot in.
 * Forwards, crossposts, and thread starters cite other channels. The bot can
 * read those even when the people who will see this reply cannot.
 */
export function shouldFollowReplyReference(
    referenceChannelId: string | null | undefined,
    allowedChannelId: string | null | undefined
): boolean {
    if (referenceChannelId == null || referenceChannelId.length === 0) return false
    if (allowedChannelId == null || allowedChannelId.length === 0) return false
    return referenceChannelId === allowedChannelId
}
