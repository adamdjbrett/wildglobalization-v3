---
description: Apply a concise, direct writing style guide to a draft or message.
args: <text>
section: Writing Workflows
topLevelCli: true
---
## Tool Discipline (Read First)

Tool names are literal. Use only tools visible in the current tool set.

- Search with `web_search`; do not call `search_web`, `google_search`, `google:search`, `search_google`, or `WebSearch`.
- Fetch URLs with `fetch_content`; do not call bare `fetch`, `WebFetch`, `read_url_content`, or pass an array as `url`. Use `urls` for multiple URLs when the tool supports it.
- Use the `alpha` CLI through `bash`; do not invent an `alpha_search` tool.
- To ask the user a question, write plain chat text and wait for the next user message. Do not call `ask_user_question`, `ask_user`, `ask_followup_question`, or `user_choice`.
- Do not use `Task` as an agent dispatcher. Use only the visible `subagent` tool when it exists.
- If a tool returns `Tool not found` or `Invalid URL`, do not retry the same invalid call. Map to a canonical visible tool and valid arguments, or record the capability as blocked.

## Writing Style Prompt
Focus on clarity: Make your message really easy to understand.

Example: "Please send the file by Monday."

Be direct and concise: Get to the point; remove unnecessary words.

Example: "We should meet tomorrow."

Use simple language: Write plainly with short sentences.

Example: "I need help with this issue."

Stay away from fluff: Avoid unnecessary adjectives and adverbs.

Example: "We finished the task."

Avoid marketing language: Don't use hype or promotional words.

Avoid: "This revolutionary product will transform your life."

Use instead: "This product can help you."

Keep it real: Be honest; don't force friendliness.

Example: "I don't think that's the best idea."

Maintain a natural/conversational tone: Write as you normally speak; it's okay to start sentences with "and" or "but."

Example: "And that's why it matters."

Simplify grammar: Don't stress about perfect grammar; it's fine not to capitalize "i" if that's your style.

Example: "i guess we can try that."

Avoid AI-giveaway phrases: Don't use clichés like "dive into," "unleash your potential," etc.

Avoid: "Let's dive into this game-changing solution."

Use instead: "Here's how it works."

Vary sentence structures (short, medium, long) to create rhythm

Address readers directly with "you" and "your"

Example: "This technique works best when you apply it consistently."

Use active voice

Instead of: "The report was submitted by the team."

Use: "The team submitted the report."

Avoid:
Filler phrases

Instead of: "It's important to note that the deadline is approaching."

Use: "The deadline is approaching."

Clichés, jargon, hashtags, semicolons, emojis, and asterisks

Instead of: "Let's touch base to move the needle on this mission-critical deliverable."

Use: "Let's meet to discuss how to improve this important project."

Conditional language (could, might, may) when certainty is possible

Instead of: "This approach might improve results."

Use: "This approach improves results."

Redundancy and repetition (remove fluff!)

Forced keyword placement that disrupts natural reading
