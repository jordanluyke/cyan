import { isReplyMessage, shouldFollowReplyReference } from '../../target/grok/reply-reference.js'

describe('isReplyMessage', () => {
    test('only a user reply is a conversation', () => {
        expect(isReplyMessage(19)).toBe(true)
        // Forward wrappers are ordinary messages. Pins, thread starters,
        // context-menu commands, and poll results also reference a message.
        expect(isReplyMessage(0)).toBe(false)
        expect(isReplyMessage(6)).toBe(false)
        expect(isReplyMessage(21)).toBe(false)
        expect(isReplyMessage(23)).toBe(false)
        expect(isReplyMessage(46)).toBe(false)
        expect(isReplyMessage(null)).toBe(false)
        expect(isReplyMessage(undefined)).toBe(false)
    })
})

describe('shouldFollowReplyReference', () => {
    test('follows a reply in the channel the user invoked the bot from', () => {
        expect(shouldFollowReplyReference('111', '111')).toBe(true)
    })

    test('does not follow a reference into another channel', () => {
        expect(shouldFollowReplyReference('222', '111')).toBe(false)
    })

    test('does not follow when the reference channel is missing', () => {
        expect(shouldFollowReplyReference(null, '111')).toBe(false)
        expect(shouldFollowReplyReference(undefined, '111')).toBe(false)
        expect(shouldFollowReplyReference('', '111')).toBe(false)
    })

    test('does not follow when the invoking channel is missing', () => {
        expect(shouldFollowReplyReference('111', null)).toBe(false)
        expect(shouldFollowReplyReference('111', undefined)).toBe(false)
        expect(shouldFollowReplyReference('111', '')).toBe(false)
    })
})
