Shows short messages that disappear on their own. Add one <Toaster /> to your page, then call toast(), toast.success(), toast.error(), toast.warning() or toast.info() from anywhere. Messages pause while the pointer is over them, errors are read out loud at once, and toast.promise() follows a loading task.

## Use
- Keep it to one short sentence.
- Use an action for undo. Example: toast("Tender archived", {action:{label:"Undo", onClick}}).
- Use error toasts only for things that failed. Explain what to do.

## Avoid
- Do not put essential information only in a toast. It disappears.
- Do not show more than 3 at once.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `<Toaster position>` | "top-left" \| "top-center" \| "top-right" \| "bottom-left" \| "bottom-center" \| "bottom-right" | `"bottom-center"` | Where the stack sits. |
| `<Toaster limit>` | number | `3` | Most messages shown at once. |
| `<Toaster inline>` | boolean | `false` | Place inside its container instead of the page corner. Used for previews. |
| `toast(message, options)` | (node, {status?, duration?, id?, action?, dismissable?}) => id | — | Show a message. Same id updates it. duration is in ms and Infinity keeps it. action is {label, onClick}. |
| `toast.success / error / warning / info` | (message, options) => id | — | Shortcuts that set status. |
| `toast.promise(promise, {loading, success, error})` | => id | — | Shows loading, then success or error. |
| `toast.dismiss(id?)` | void | — | Close one message, or all when no id. |

## Provide
Load tokens.css, bundle.css and bundle.js first. Wrap the page in an element with data-theme set (light or dark). Supply any text, icons and handlers through props or children.
