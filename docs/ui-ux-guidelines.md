# UI/UX guidelines

PaperFlowAI is an agent app: chat is its center, forms and data sit around it. The interface follows
ChatGPT's layout and restraint, built with Mantine. Copy its calm, not its pixels.

These rules win over the `mantine-ui` skill where the two disagree (see
[Exceptions to the mantine-ui skill](#exceptions-to-the-mantine-ui-skill)). Everything else in that
skill applies.

## Components

- Use a Mantine component wherever one fits. Check <https://alpha.mantine.dev/llms.txt> before
  deciding that none does.
- When none fits, build the component from Mantine components and the Mantine Styles API (skills
  `mantine-custom-components` and `mantine-combobox`), so that it follows the theme.
- When a feature uses a library, use that library's components and make them match:
  - Headless or replaceable UI (`assistant-ui` primitives, `react-querybuilder` controls) renders
    Mantine components.
  - Libraries that render their own UI (SurveyJS) are themed with our primary color, font and radius.
- Style with component props and the theme first, then with one CSS module per component. Take
  colors, spacing, radius and font sizes from Mantine's CSS variables.
- Icons come only from `@tabler/icons-react`, outline style: 16px in buttons and menus, 20px in
  navigation. An icon-only button has an `aria-label` and a `Tooltip`.

## Look

- **Light only.** There is no dark mode: write no dark styles and offer no color scheme switch.
- **Neutral surfaces.** Pages are white, the sidebar is `--mantine-color-surface-muted`. Separate
  areas with whitespace before reaching for a border, and use shadows only on floating elements.
- **Primary color is rare.** It marks the main action, links and focus. It comes from
  `NEXT_PUBLIC_PRIMARY_COLOR` and can be any hue, so refer to it as the primary color
  (`var(--mantine-primary-color-filled)`, or no `color` prop at all) and never as a fixed color.
- **Rounding.** Controls and cards use the default radius (`md`, 8px). Dialogs use `lg`, the chat
  composer uses `xl`.
- **Type.** Geist for text, Geist Mono for code. Build hierarchy with size and weight.

## Layout

- **Sidebar** on the left, collapsible, a drawer on small screens. From top to bottom: shell logo, new
  chat and search, navigation and history, user menu.
- **Conversation** in one centered column, about 768px wide, that scrolls on its own.
- **Composer** fixed below the conversation at the same width. It grows with its text up to a limit,
  then scrolls. Enter sends, Shift+Enter adds a line, and the send button becomes a stop button while
  the agent answers.
- **Messages**: the user's message is a neutral bubble aligned right. The agent's answer is plain text
  on the page, without a bubble. Message actions are icon buttons below the message.
- **Agent activity** is always visible: stream text as it arrives, show running tools as a short
  collapsible line, and show a failed answer in place with a retry action.
- **Empty states** say what the page is for and offer the next action.
- Every page works at 390px width without scrolling sideways.

## Actions

- One `filled` button per view, for the main action. Other actions are `variant="default"`.
- **Destructive actions are recognizable without color**, because the primary color may be red. Put
  them in a menu, or in an `outline` button with `color="red"` and `IconTrash`. Never make one the
  filled button of a page.
- A destructive action always opens a confirmation that names what will be deleted. Its confirm button
  repeats the verb ("Formular löschen"), next to "Abbrechen".

## Language

- Everything a user reads is German and addresses them as "Sie": labels, text, notifications, form
  validation and error alerts.
- Code, comments, docs, logs and thrown errors are English.
- Never show a raw error message from a library or the server. Log it, and show a German text that
  says what went wrong and what to do next.

## Branding

- App name, company name, logos, favicon and primary color come from `src/lib/branding.ts`, which
  validates the `NEXT_PUBLIC_*` variables documented in `.env.example`. Never hard-code them or read
  those variables elsewhere.
- Show the logo with `AppLogo`, which falls back to the app name as text.

## Exceptions to the mantine-ui skill

| The skill says | Here |
| --- | --- |
| Every region of the page is white | The sidebar is `--mantine-color-surface-muted` |
| Never use `subtle` | Icon buttons in the sidebar, the header, the composer and below messages are `variant="subtle" color="gray"` |
| Navigation uses `NavLink variant="rail"` | The current item has a neutral background and no bar |
| Destructive text buttons are `variant="default"` | `outline`, `color="red"`, with `IconTrash` |
| Check every screen in dark mode | Light only |

Its checker, `check.mjs`, may report these cases. Leave them as they are and fix the rest.
