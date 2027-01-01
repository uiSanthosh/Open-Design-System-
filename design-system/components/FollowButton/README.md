A toggle button for following a person or topic. Not following is a filled button with an add icon. Following is a stroke button. On hover, Following changes to Unfollow in red so the action is clear. It uses aria-pressed.

## Use
- Update the follower count in your own code in onChange.
- Keep Follow and Following the same width where you can, so the layout does not jump.

## Avoid
- Do not ask for confirmation on Unfollow. It is easy to undo.
- Do not use it for actions that cannot be undone.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `following / defaultFollowing` | boolean | `false` | Controlled or starting state. |
| `onChange` | (following) => void | — | Runs when the state flips. |
| `followLabel / followingLabel / unfollowLabel` | string | `"Follow" / "Following" / "Unfollow"` | Text for each state. |
| `size` | "medium" \| "small" \| "xsmall" | `"small"` | Button height. |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
