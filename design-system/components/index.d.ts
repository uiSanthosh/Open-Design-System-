import * as React from "react";
export interface IconProps {
  /** Remix icon name, e.g. "add-line", "arrow-right-s-line". See Icon.names. */
  name?: string;
  /** Pixel size. 16 in tags, hints and small badges; 20 everywhere else. */
  size?: "number" | "string";
  className?: string;
  children?: React.ReactNode;
}
export interface ButtonProps {
  /** Intent: brand blue, inverted neutral, or destructive. */
  variant?: "primary" | "neutral" | "error";
  /** Emphasis from loudest (filled) to quietest (ghost). */
  mode?: "filled" | "stroke" | "lighter" | "ghost";
  /** 40 / 36 / 32 / 28px tall; medium has a 10px radius, the rest 8px. */
  size?: "medium" | "small" | "xsmall" | "xxsmall";
  /** Remix icon name; sized 20px with -4px side margin. */
  leadingIcon?: string;
  /** Remix icon name; sized 20px with -4px side margin. */
  trailingIcon?: string;
  /** Shows a Spinner in place of the leading icon, blocks clicks and sets aria-busy. The button keeps its size and focus. */
  loading?: boolean;
  /** Flat bg-weak-50 fill, text-disabled-300 text, no ring. */
  disabled?: boolean;
  className?: string;
  children?: React.ReactNode;
}
export interface ButtonGroupProps {
  /** 36 / 32 / 28px tall. */
  size?: "small" | "xsmall" | "xxsmall";
  /** Buttons in order. Icon-only items need an aria-label. */
  items?: {label, icon?, value?, disabled?, "aria-label"?}[];
  /** Optional pressed state (aria-pressed); the pressed item inverts to bg-strong-950. */
  value?: string;
  /** Optional pressed state (aria-pressed); the pressed item inverts to bg-strong-950. */
  onChange?: string;
  className?: string;
  children?: React.ReactNode;
}
export interface CompactButtonProps {
  /** Bordered, transparent, or white with shadow. */
  variant?: "stroke" | "ghost" | "white";
  /** 24px box with a 20px icon, or 20px box with an 18px icon. */
  size?: "large" | "medium";
  /** Circular instead of 6px radius. */
  fullRadius?: boolean;
  /** Glyph. */
  icon?: string;
  className?: string;
  children?: React.ReactNode;
}
export interface FancyButtonProps {
  /** basic is the white stroke version. */
  variant?: "neutral" | "primary" | "destructive" | "basic";
  /** 40 / 36 / 32px. */
  size?: "medium" | "small" | "xsmall";
  /** leadingIcon */
  leadingIcon?: string;
  /** trailingIcon */
  trailingIcon?: string;
  /** Shows a Spinner and blocks clicks. */
  loading?: boolean;
  className?: string;
  children?: React.ReactNode;
}
export interface LinkButtonProps {
  /** Text color. */
  variant?: "gray" | "black" | "primary" | "error";
  /** 14px or 12px. */
  size?: "medium" | "small";
  /** Always underlined. */
  underline?: boolean;
  /** Renders an anchor when set. */
  href?: string;
  className?: string;
  children?: React.ReactNode;
}
export interface AvatarProps {
  /** Pixel diameter. */
  size?: 20 | 24 | 32 | 40 | 48 | 56 | 64 | 72 | 80;
  /** Initials background (200 step) and text (950 step). */
  color?: "gray" | "yellow" | "blue" | "sky" | "purple" | "red";
  /** Image URL; consumer provides it. */
  src?: string;
  /** Status dot, scaled with size. */
  status?: "online" | "offline" | "busy";
  /** Red dot. */
  notification?: boolean;
  /** Initials. */
  children?: string;
  className?: string;
  children?: React.ReactNode;
}
export interface AvatarGroupProps {
  /** Avatars in order. */
  avatars?: {initials?, src?, color?}[];
  /** Avatar size. */
  size?: number;
  /** Shown before +N. */
  max?: number;
  className?: string;
  children?: React.ReactNode;
}
export interface AvatarGroupCompactProps {
  /** avatars */
  avatars?: {initials?, src?, color?}[];
  /** Avatar size; text scales with it. */
  size?: number;
  /** max */
  max?: number;
  /** Real total when only a sample is passed. */
  total?: number;
  className?: string;
  children?: React.ReactNode;
}
export interface BadgeProps {
  /** Light uses *-light fill with *-dark text. */
  variant?: "filled" | "light" | "lighter" | "stroke";
  /** gray→faded, blue→information, orange→warning, red→error, green→success, yellow→away, purple→feature, sky→verified, pink→highlighted, teal→stable. */
  color?: "gray" | "blue" | "orange" | "red" | "green" | "yellow" | "purple" | "sky" | "pink" | "teal";
  /** 20px / 16px (small is uppercase 11px). */
  size?: "medium" | "small";
  /** icon */
  icon?: string;
  /** Leading dot. */
  dot?: boolean;
  /** Equal width and height for single characters. */
  square?: boolean;
  className?: string;
  children?: React.ReactNode;
}
export interface BannerProps {
  /** variant */
  variant?: "filled" | "light" | "lighter" | "stroke";
  /** feature is neutral (faded). */
  status?: "error" | "warning" | "success" | "information" | "feature";
  /** Defaults to the status glyph. */
  icon?: string;
  /** Shows the dismiss button. */
  onClose?: () => void;
  className?: string;
  children?: React.ReactNode;
}
export interface DataTableProps {
  /** render(row) returns a node for custom cells. sortable makes the header a button. sortValue(row) gives the value to sort by when the cell shows a node. */
  columns?: {key, header, render?, align?, muted?, sortable?, sortValue?}[];
  /** Row data. */
  rows?: object[];
  /** Adds a leading checkbox column with select all. */
  selectable?: boolean;
  /** Controlled selected row keys. */
  selected?: any[];
  /** Initial selected row keys. */
  defaultSelected?: any[];
  /** onSelectionChange */
  onSelectionChange?: (arg: any) => void;
  /** Row field used as the key. Set it so selection survives sorting. */
  rowKey?: "string" | "(row,i)=>key";
  /** Controlled sort. */
  sort?: {key: string, dir: "asc" | "desc"} | null;
  /** Initial sort. */
  defaultSort?: {key, dir} | null;
  /** Click cycles ascending, descending, then off. */
  onSortChange?: (arg: any) => void;
  /** Do not sort here. Use it when the server sorts and you pass sorted rows. */
  manualSort?: boolean;
  /** Keep the header visible while the body scrolls. Set maxHeight too. */
  stickyHeader?: boolean;
  /** Height of the scroll area. */
  maxHeight?: "number" | "string";
  /** Shows skeleton rows. */
  loading?: boolean;
  /** How many skeleton rows. */
  loadingRows?: number;
  /** Shown when rows is empty. */
  empty?: React.ReactNode;
  /** Makes rows clickable and keyboard reachable. */
  onRowClick?: (arg: any) => void;
  /** Content under the table, such as Pagination. */
  footer?: React.ReactNode;
  /** Small caption below the table. */
  caption?: React.ReactNode;
  /** Space above the first row. */
  spacing?: number;
  className?: string;
  children?: React.ReactNode;
}
export interface DividerProps {
  /** line-text puts a label between two lines; solid-text is a full-width labeled band. */
  variant?: "line" | "line-spacing" | "line-text" | "content" | "text" | "solid-text";
  className?: string;
  children?: React.ReactNode;
}
export interface KbdProps {
  /** Key label. */
  children?: React.ReactNode;
  className?: string;
  children?: React.ReactNode;
}
export interface ProgressBarProps {
  /** value */
  value?: number;
  /** max */
  max?: number;
  /** information, error, warning, success. */
  color?: "blue" | "red" | "orange" | "green";
  className?: string;
  children?: React.ReactNode;
}
export interface ProgressCircleProps {
  /** value */
  value?: number;
  /** max */
  max?: number;
  /** Diameter. */
  size?: 48 | 56 | 64 | 72 | 80;
  /** Centered label. */
  children?: React.ReactNode;
  className?: string;
  children?: React.ReactNode;
}
export interface RatingProps {
  /** Supports fractions. */
  value?: number;
  /** max */
  max?: number;
  /** Makes it interactive. */
  onChange?: (arg: number) => void;
  className?: string;
  children?: React.ReactNode;
}
export interface StatusBadgeProps {
  /** variant */
  variant?: "light" | "stroke";
  /** success, warning, error, faded. */
  status?: "completed" | "pending" | "failed" | "disabled";
  /** Dot instead of icon. */
  dot?: boolean;
  className?: string;
  children?: React.ReactNode;
}
export interface TagProps {
  /** variant */
  variant?: "stroke" | "gray";
  /** icon */
  icon?: string;
  /** Shows the x button. */
  onDismiss?: () => void;
  /** disabled */
  disabled?: boolean;
  className?: string;
  children?: React.ReactNode;
}
export interface AlertProps {
  /** Stroke adds shadow-regular-md and a stroke-soft-200 ring. */
  variant?: "filled" | "light" | "lighter" | "stroke";
  /** feature uses the neutral faded token. */
  status?: "error" | "warning" | "success" | "information" | "feature";
  /** 8 / 8 / 12px radius; large supports title and actions. */
  size?: "xsmall" | "small" | "large";
  /** Large only. */
  title?: string;
  /** Large only; LinkButtons. */
  actions?: React.ReactNode;
  /** onClose */
  onClose?: () => void;
  className?: string;
  children?: React.ReactNode;
}
export interface NotificationProps {
  /** status */
  status?: string;
  /** title */
  title?: string;
  /** LinkButtons. */
  actions?: React.ReactNode;
  /** onClose */
  onClose?: () => void;
  className?: string;
  children?: React.ReactNode;
}
export interface ToastProps {
  /** status */
  status?: string;
  /** dismissable */
  dismissable?: boolean;
  className?: string;
  children?: React.ReactNode;
}
export interface TooltipProps {
  /** content */
  content?: React.ReactNode;
  /** xsmall is 12px text, small 14px, medium 14px 500 in a 12px-radius card. */
  size?: "xsmall" | "small" | "medium";
  /** variant */
  variant?: "dark" | "light";
  /** Accessible name for the panel dialog. */
  label?: string;
  /** side */
  side?: "top" | "bottom" | "left" | "right";
  /** Forces visible. */
  open?: boolean;
  className?: string;
  children?: React.ReactNode;
}
export interface LabelProps {
  /** Primary-colored asterisk. */
  required?: boolean;
  /** Secondary text, e.g. "(optional)". */
  sub?: string;
  /** disabled */
  disabled?: boolean;
  className?: string;
  children?: React.ReactNode;
}
export interface HintProps {
  /** error-base text and icon. */
  hasError?: boolean;
  /** disabled */
  disabled?: boolean;
  /** icon */
  icon?: string;
  className?: string;
  children?: React.ReactNode;
}
export interface InputProps {
  /** 40 / 36 / 32px. */
  size?: "medium" | "small" | "xsmall";
  /** error-base border and error focus ring. */
  hasError?: boolean;
  /** Icon color follows placeholder state. */
  leadingIcon?: string;
  /** Icon color follows placeholder state. */
  trailingIcon?: string;
  /** Bordered affix cells outside the field. */
  prefix?: React.ReactNode;
  /** Bordered affix cells outside the field. */
  suffix?: React.ReactNode;
  /** Text inside the field. */
  inlinePrefix?: React.ReactNode;
  /** Text inside the field. */
  inlineSuffix?: React.ReactNode;
  /** "password" adds a reveal button. */
  type?: string;
  className?: string;
  children?: React.ReactNode;
}
export interface TextareaProps {
  /** Bare field, 112px min height. */
  simple?: boolean;
  /** Simple only: lets the user drag the field taller. */
  resizable?: boolean;
  /** Hard limit. Shows n/max in the footer. */
  maxLength?: number;
  /** Soft limit. The user can type past it; the counter and border turn error. */
  max?: number;
  /** hasError */
  hasError?: boolean;
  /** Counter turns text-disabled-300. */
  disabled?: boolean;
  className?: string;
  children?: React.ReactNode;
}
export interface CheckboxProps {
  /** checked */
  checked?: boolean;
  /** defaultChecked */
  defaultChecked?: boolean;
  /** Dash instead of check. */
  indeterminate?: boolean;
  /** Wraps the box in a label row. */
  label?: React.ReactNode;
  /** Shown as (sublabel) in text-sub-600. */
  sublabel?: string;
  /** Small blue badge, for example NEW. */
  badge?: string;
  /** Helper text under the label. */
  description?: React.ReactNode;
  /** Usually a LinkButton under the description. */
  action?: React.ReactNode;
  /** Soft background; checked and disabled keeps the soft fill. */
  disabled?: boolean;
  className?: string;
  children?: React.ReactNode;
}
export interface RadioProps {
  /** Group via the same name. */
  name?: string;
  /** Group via the same name. */
  value?: string;
  /** checked */
  checked?: boolean;
  /** defaultChecked */
  defaultChecked?: boolean;
  /** label */
  label?: React.ReactNode;
  /** Same as Checkbox. */
  sublabel?: string;
  /** Same as Checkbox. */
  badge?: string;
  /** description */
  description?: React.ReactNode;
  /** action */
  action?: React.ReactNode;
  /** Soft background; checked and disabled keeps the soft ring. */
  disabled?: boolean;
  className?: string;
  children?: React.ReactNode;
}
export interface SwitchProps {
  /** checked */
  checked?: boolean;
  /** defaultChecked */
  defaultChecked?: boolean;
  /** onChange */
  onChange?: (arg: any) => void;
  /** Wraps the toggle in a label row. */
  label?: React.ReactNode;
  /** sublabel */
  sublabel?: string;
  /** badge */
  badge?: string;
  /** description */
  description?: React.ReactNode;
  /** action */
  action?: React.ReactNode;
  /** White track with a stroke. */
  disabled?: boolean;
  className?: string;
  children?: React.ReactNode;
}
export interface SliderProps {
  /** An array turns on range mode. */
  value?: "number" | "[number,number]";
  /** An array turns on range mode. */
  defaultValue?: "number" | "[number,number]";
  /** Range with default 25 and 75. */
  range?: boolean;
  /** min */
  min?: number;
  /** max */
  max?: number;
  /** step */
  step?: number;
  /** Value bubble on hover, drag and focus; "always" keeps it visible. */
  tooltip?: boolean | "always";
  /** Thumbs and range turn text-disabled-300. */
  disabled?: boolean;
  /** onChange */
  onChange?: "(n" | "[n,n])=>void";
  className?: string;
  children?: React.ReactNode;
}
export interface SelectProps {
  /** Groups and separators are not selectable. */
  options?: {value, label, icon?, disabled?} | {type:"group", label} | {type:"separator"};
  /** value */
  value?: string;
  /** defaultValue */
  defaultValue?: string;
  /** placeholder */
  placeholder?: string;
  /** compactForInput has no ring or radius, to sit inside an Input; inline is a 20px text trigger. */
  variant?: "default" | "compact" | "compactForInput" | "inline";
  /** 40 / 36 / 32px. */
  size?: "medium" | "small" | "xsmall";
  /** Error uses the error-base ring and sets aria-invalid on the trigger. */
  hasError?: boolean;
  /** Error uses the error-base ring and sets aria-invalid on the trigger. */
  disabled?: boolean;
  /** id goes on the trigger so a Label can point at it. name adds a hidden input so the value posts with a form. */
  id?: string;
  /** id goes on the trigger so a Label can point at it. name adds a hidden input so the value posts with a form. */
  name?: string;
  /** Name and describe the trigger. With none of them, the trigger is named by its visible text. */
  arialabel?: string;
  /** Name and describe the trigger. With none of them, the trigger is named by its visible text. */
  arialabelledby?: string;
  /** Name and describe the trigger. With none of them, the trigger is named by its visible text. */
  ariadescribedby?: string;
  className?: string;
  children?: React.ReactNode;
}
export interface DigitInputProps {
  /** length */
  length?: number;
  /** value */
  value?: string;
  /** defaultValue */
  defaultValue?: string;
  /** Square slots (1:1) instead of 64px tall. */
  square?: boolean;
  /** hasError */
  hasError?: boolean;
  /** disabled */
  disabled?: boolean;
  className?: string;
  children?: React.ReactNode;
}
export interface FileUploadProps {
  /** Copy. */
  title?: string;
  /** Copy. */
  description?: string;
  /** Passed to the file input. */
  accept?: string / boolean;
  /** Passed to the file input. */
  multiple?: string / boolean;
  /** Weak background; text turns disabled. */
  disabled?: boolean;
  /** onFiles */
  onFiles?: (arg: any) => void;
  className?: string;
  children?: React.ReactNode;
}
export interface FileFormatIconProps {
  /** Label text; 4 letters shrink the type. */
  format?: string;
  /** 40 / 32px. */
  size?: "medium" | "small";
  /** Maps to the 500 step of each palette. */
  color?: "red" | "orange" | "yellow" | "green" | "sky" | "blue" | "purple" | "pink" | "gray";
  className?: string;
  children?: React.ReactNode;
}
export interface ColorPickerProps {
  /** value */
  value?: string;
  /** defaultValue */
  defaultValue?: string;
  /** onChange */
  onChange?: (arg: any) => void;
  /** swatches */
  swatches?: string[];
  className?: string;
  children?: React.ReactNode;
}
export interface DatepickerProps {
  /** Range value is {from, to}. */
  mode?: "single" | "range";
  /** value */
  value?: Date | {from, to?};
  /** defaultValue */
  defaultValue?: Date | {from, to?};
  /** onChange */
  onChange?: (arg: any) => void;
  /** Initial month. */
  month?: Date;
  /** Days outside are disabled. */
  min?: Date;
  /** Days outside are disabled. */
  max?: Date;
  /** Individual disabled days. */
  disabledDates?: "Date[]" | "(Date)=>boolean";
  /** Show days of the next and previous month. */
  showOutsideDays?: boolean;
  className?: string;
  children?: React.ReactNode;
}
export interface AccordionProps {
  /** items */
  items?: {title, content, icon?, disabled?}[];
  /** type */
  type?: "single" | "multiple";
  /** Indexes. */
  defaultOpen?: number[];
  /** Which side the plus and minus sits on. */
  arrow?: "right" | "left";
  /** Custom open and close icons. */
  iconClosed?: string;
  /** Custom open and close icons. */
  iconOpen?: string;
  className?: string;
  children?: React.ReactNode;
}
export interface BreadcrumbProps {
  /** Items without href render as text. */
  items?: {label, href?, icon?}[];
  /** separator */
  separator?: string | "slash" | "dot";
  className?: string;
  children?: React.ReactNode;
}
export interface SegmentedControlProps {
  /** items */
  items?: {value, label, icon?, disabled?}[];
  /** value */
  value?: string;
  /** defaultValue */
  defaultValue?: string;
  /** onChange */
  onChange?: (arg: any) => void;
  className?: string;
  children?: React.ReactNode;
}
export interface TabMenuHorizontalProps {
  /** items */
  items?: {value, label, icon?, badge?, disabled?}[];
  /** value */
  value?: string;
  /** defaultValue */
  defaultValue?: string;
  /** onChange */
  onChange?: (arg: any) => void;
  className?: string;
  children?: React.ReactNode;
}
export interface TabMenuVerticalProps {
  /** items */
  items?: {value, label, icon?}[];
  /** value */
  value?: string;
  /** defaultValue */
  defaultValue?: string;
  /** onChange */
  onChange?: (arg: any) => void;
  className?: string;
  children?: React.ReactNode;
}
export interface DotStepperProps {
  /** count */
  count?: number;
  /** current */
  current?: number;
  /** 8px or 4px. */
  size?: "medium" | "small";
  /** onChange */
  onChange?: (arg: any) => void;
  className?: string;
  children?: React.ReactNode;
}
export interface HorizontalStepperProps {
  /** state: "completed" | "current" | "default". */
  steps?: {label, state?}[];
  className?: string;
  children?: React.ReactNode;
}
export interface VerticalStepperProps {
  /** steps */
  steps?: {label, state?}[];
  className?: string;
  children?: React.ReactNode;
}
export interface PaginationProps {
  /** total */
  total?: number;
  /** page */
  page?: number;
  /** defaultPage */
  defaultPage?: number;
  /** variant */
  variant?: "basic" | "rounded" | "group";
  /** onChange */
  onChange?: (arg: number) => void;
  className?: string;
  children?: React.ReactNode;
}
export interface ModalProps {
  /** Controlled open state. With a trigger the default is closed. */
  open?: boolean;
  /** Initial state when a trigger is used. */
  defaultOpen?: boolean;
  /** onOpenChange */
  onOpenChange?: (arg: any) => void;
  /** Element that opens the modal. */
  trigger?: React.ReactNode;
  /** Panel without the scrim. */
  inline?: boolean;
  /** Colors the header icon; picks a default icon. */
  type?: "error" | "warning" | "information" | "success";
  /** Header, body and footer alignment. */
  align?: "left" | "center";
  /** 40px circle in the header. */
  icon?: string;
  /** title */
  title?: string;
  /** description */
  description?: string;
  /** Actions, aligned to the right. */
  footer?: React.ReactNode;
  /** Left footer slot: a Checkbox, a Switch or helper text. */
  footerStart?: React.ReactNode;
  /** Top-right close button. */
  showClose?: boolean;
  /** onClose */
  onClose?: () => void;
  className?: string;
  children?: React.ReactNode;
}
export interface DrawerProps {
  /** Controlled open state. With a trigger the default is closed. */
  open?: boolean;
  /** Initial state when a trigger is used. */
  defaultOpen?: boolean;
  /** onOpenChange */
  onOpenChange?: (arg: any) => void;
  /** Element that opens the drawer. */
  trigger?: React.ReactNode;
  /** inline */
  inline?: boolean;
  /** title */
  title?: string;
  /** Equal-width buttons. */
  footer?: React.ReactNode;
  /** Ghost close button in the header. */
  showCloseButton?: boolean;
  /** onClose */
  onClose?: () => void;
  className?: string;
  children?: React.ReactNode;
}
export interface DropdownProps {
  /** Clickable trigger. */
  trigger?: React.ReactNode;
  /** type is checkbox or radio; toggle shows a switch; items opens a sub menu. */
  items?: {label, icon?, flag?, leading?, sublabel?, badge?, shortcut?, type?, toggle?, checked?, group?, items?, inset?, destructive?, disabled?, heading?, divider?, onSelect?}[];
  /** defaultOpen */
  defaultOpen?: boolean;
  /** Controlled open state. */
  open?: boolean;
  /** onOpenChange */
  onOpenChange?: (arg: any) => void;
  /** Called when an item is chosen. */
  onSelect?: (arg: any) => void;
  /** side */
  side?: "bottom" | "top" | "left" | "right";
  /** align */
  align?: "start" | "center" | "end";
  /** Gap to the trigger in px. */
  sideOffset?: number;
  /** width */
  width?: number;
  /** Panel only. */
  inline?: boolean;
  className?: string;
  children?: React.ReactNode;
}
export interface PopoverProps {
  /** Element that opens the popover. Leave out for a static panel. */
  trigger?: React.ReactNode;
  /** Controlled open state. */
  open?: boolean;
  /** defaultOpen */
  defaultOpen?: boolean;
  /** onOpenChange */
  onOpenChange?: (arg: any) => void;
  /** Side of the trigger where the panel appears; the arrow points back at it. */
  side?: "top" | "bottom" | "left" | "right";
  /** align */
  align?: "start" | "center" | "end";
  /** Gap to the trigger in px. */
  sideOffset?: number;
  /** arrow is an older alias. */
  showArrow?: boolean;
  /** Removes the panel surface. */
  unstyled?: boolean;
  /** Shows a close button, top right. */
  onClose?: () => void;
  className?: string;
  children?: React.ReactNode;
}
export interface CommandMenuProps {
  /** groups */
  groups?: {heading, items:{label, icon?, shortcut?, disabled?, onSelect?}[]}[];
  /** placeholder */
  placeholder?: string;
  /** Item size. */
  size?: "small" | "medium";
  /** Footer key hints. */
  hints?: {keys: string[], label}[];
  /** Custom footer; use CommandMenu.Footer and CommandMenu.FooterKeyBox. */
  footer?: React.ReactNode;
  /** Dialog on a scrim. */
  modal?: boolean;
  /** Controlled open state (modal). */
  open?: boolean;
  /** defaultOpen */
  defaultOpen?: boolean;
  /** onOpenChange */
  onOpenChange?: (arg: any) => void;
  /** Letter that opens it with ⌘ or Ctrl, for example "k". */
  hotkey?: string;
  /** onSelect */
  onSelect?: (arg: any) => void;
  /** onClose */
  onClose?: () => void;
  className?: string;
  children?: React.ReactNode;
}
export interface LineChartProps {
  /** One entry per line. color is a chart slot 1 to 8 or any CSS color. null breaks the line. */
  series?: {name: string, data: (number|null)[], color?: number|string}[];
  /** X axis labels, one per data point. */
  labels?: string[];
  /** Chart height in px. Width fills the container. */
  height?: number;
  /** Line shape. */
  curve?: "smooth" | "linear" | "step";
  /** Fill under each line with a light wash. */
  area?: boolean;
  /** Stack areas. Use with area. */
  stacked?: boolean;
  /** Horizontal hairlines. */
  grid?: boolean;
  /** Clickable legend. Click to hide a series. */
  legend?: boolean;
  /** Crosshair and tooltip on hover and arrow keys. */
  tooltip?: boolean;
  /** Show a dot on every point. */
  dots?: boolean;
  /** Force the axis minimum. */
  yMin?: number;
  /** Force the axis maximum. */
  yMax?: number;
  /** Formats ticks, tooltip values and the table. */
  valueFormat?: (arg: any) => string;
  /** Dashed target or limit lines. */
  referenceLines?: {value: number, label?: string}[];
  /** Heading above the chart. */
  title?: string;
  /** Small text under the title. */
  description?: string;
  /** Show a Chart and Table switch. */
  tableView?: boolean;
  /** Overrides the spoken summary. */
  ariaLabel?: string;
  className?: string;
  children?: React.ReactNode;
}
export interface AreaChartProps {
  /** One entry per area. */
  series?: {name: string, data: (number|null)[], color?: number|string}[];
  /** X axis labels. */
  labels?: string[];
  /** Stack the areas to show the total. */
  stacked?: boolean;
  /** Line shape. */
  curve?: "smooth" | "linear" | "step";
  /** Chart height in px. */
  height?: number;
  /** Clickable legend. */
  legend?: boolean;
  /** Formats ticks and tooltip values. */
  valueFormat?: (arg: any) => string;
  /** Same as LineChart. */
  title?: —;
  /** Same as LineChart. */
  description?: —;
  /** Same as LineChart. */
  tableView?: —;
  /** Same as LineChart. */
  referenceLines?: —;
  className?: string;
  children?: React.ReactNode;
}
export interface BarChartProps {
  /** One entry per bar color. */
  series?: {name: string, data: number[], color?: number|string}[];
  /** Category names. */
  labels?: string[];
  /** Bars grow to the right. Good for long labels. */
  horizontal?: boolean;
  /** Stack series on top of each other. */
  stacked?: boolean;
  /** Chart height in px. */
  height?: number;
  /** Hairlines behind the bars. */
  grid?: boolean;
  /** Clickable legend. */
  legend?: boolean;
  /** Tooltip on hover and arrow keys. */
  tooltip?: boolean;
  /** Print the value at the end of each bar. */
  valueLabels?: boolean;
  /** Formats values. */
  valueFormat?: (arg: any) => string;
  /** Dashed target line. */
  referenceLines?: {value: number, label?: string}[];
  /** Same as LineChart. */
  title?: —;
  /** Same as LineChart. */
  description?: —;
  /** Same as LineChart. */
  tableView?: —;
  className?: string;
  children?: React.ReactNode;
}
export interface DonutChartProps {
  /** The parts of the whole. */
  data?: {name: string, value: number, color?: number|string}[];
  /** Diameter in px. */
  size?: number;
  /** Ring width in px. */
  thickness?: number;
  /** Draw a filled pie instead of a ring. */
  pie?: boolean;
  /** Large text in the center. */
  centerValue?: string;
  /** Small text under the center value. */
  centerLabel?: string;
  /** Legend position. */
  legend?: "right" | "bottom" | false;
  /** Formats values. */
  valueFormat?: (arg: any) => string;
  /** Same as LineChart. */
  title?: —;
  /** Same as LineChart. */
  description?: —;
  /** Same as LineChart. */
  tableView?: —;
  className?: string;
  children?: React.ReactNode;
}
export interface SparklineProps {
  /** Values from oldest to newest. */
  data?: "(number" | "null)[]";
  /** Width in px. */
  width?: number;
  /** Height in px. */
  height?: number;
  /** Chart slot 1 to 8 or any CSS color. */
  color?: "number" | "string";
  /** Line or small bars. */
  variant?: "line" | "bar";
  /** Fill under the line. */
  area?: boolean;
  /** Mark the last point. */
  endDot?: boolean;
  /** Line shape. */
  curve?: "smooth" | "linear" | "step";
  /** Overrides the spoken description. */
  ariaLabel?: string;
  className?: string;
  children?: React.ReactNode;
}
export interface SocialButtonProps {
  /** Picks the logo, label and brand color. */
  provider?: "apple" | "github" | "x" | "amazon" | "google" | "facebook" | "linkedin" | "microsoft";
  /** Brand fill or white with a border. */
  mode?: "filled" | "stroke";
  /** 40 or 36px tall. */
  size?: "medium" | "small";
  /** Square button with the logo only. The label becomes the aria-label. */
  iconOnly?: boolean;
  /** Shows a Spinner and blocks clicks. */
  loading?: boolean;
  /** Use another Remix icon for a provider that is not listed. */
  icon?: string;
  /** Brand color for a custom provider. */
  color?: CSS color;
  /** Flat disabled look. */
  disabled?: boolean;
  /** Button label. */
  children?: React.ReactNode;
  className?: string;
  children?: React.ReactNode;
}
export interface SpinnerProps {
  /** Diameter in px. */
  size?: number;
  /** current takes the text color of the parent. */
  color?: "primary" | "gray" | "white" | "current";
  /** Spoken text. */
  label?: string;
  /** Hide it from screen readers when the parent already says it is busy. */
  decorative?: boolean;
  className?: string;
  children?: React.ReactNode;
}
export interface SkeletonProps {
  /** Block, round or a line of text. */
  shape?: "rect" | "circle" | "text";
  /** Width in px or any CSS size. */
  width?: "number" | "string";
  /** Height in px. */
  height?: "number" | "string";
  /** Corner radius for rect. */
  radius?: number;
  /** For text: how many lines. The last one is shorter. */
  lines?: number;
  className?: string;
  children?: React.ReactNode;
}
export interface EmptyStateProps {
  /** Remix icon in the round tile. */
  icon?: string;
  /** Short title. */
  title?: React.ReactNode;
  /** One sentence. */
  description?: React.ReactNode;
  /** Buttons under the text. */
  actions?: React.ReactNode;
  /** Use small inside a table or card. */
  size?: "medium" | "small";
  className?: string;
  children?: React.ReactNode;
}
export interface CardProps {
  /** Border, soft shadow or weak fill. */
  variant?: "stroke" | "shadow" | "filled";
  /** 12, 20 or 24px. none is for tables or images that touch the edges. */
  padding?: "none" | "sm" | "md" | "lg";
  /** Render as section, article or a link. */
  as?: element;
  /** Title block with optional buttons on the right. */
  CardHeadertitle?: React.ReactNode;
  /** Title block with optional buttons on the right. */
  description?: React.ReactNode;
  /** Title block with optional buttons on the right. */
  actions?: React.ReactNode;
  /** Row of actions with a top border. */
  CardFooter?: React.ReactNode;
  className?: string;
  children?: React.ReactNode;
}
export interface StatTileProps {
  /** What the number is. */
  label?: string;
  /** The number, already formatted. */
  value?: React.ReactNode;
  /** Change in percent. A number gets a + sign and %. Up is green, down is red. */
  delta?: "number" | "string";
  /** Small text after the change, such as "vs last month". */
  deltaLabel?: string;
  /** Lower is better, so down is green. */
  invert?: boolean;
  /** Points for the sparkline. */
  trend?: number[];
  /** Small icon before the label. */
  icon?: string;
  /** Skeleton placeholders. */
  loading?: boolean;
  className?: string;
  children?: React.ReactNode;
}
export interface CopyButtonProps {
  /** The text to copy. A function is called at click time. */
  value?: "string" | "()=>string";
  /** Text before and after copying. */
  label?: string;
  /** Text before and after copying. */
  copiedLabel?: string;
  /** Square button. The label becomes the aria-label. */
  iconOnly?: boolean;
  /** Milliseconds to show the Copied state. */
  timeout?: number;
  /** Runs after a successful copy. */
  onCopy?: (arg: any) => void;
  /** Same values as Button. */
  variant?: Button props;
  /** Same values as Button. */
  mode?: Button props;
  /** Same values as Button. */
  size?: Button props;
  className?: string;
  children?: React.ReactNode;
}
export interface DownloadButtonProps {
  /** Starts a browser download. */
  href?: string;
  /** Starts a browser download. */
  filename?: string;
  /** Runs on click. The button stays in the downloading state until a returned promise finishes. */
  onDownload?: "()=>void" | "Promise";
  /** Control the state yourself. */
  status?: "idle" | "downloading" | "done";
  /** Control the state yourself. */
  defaultStatus?: "idle" | "downloading" | "done";
  /** 0 to 100. Shows a percent and a bar. */
  progress?: number;
  /** Text for each state. */
  label?: string;
  /** Text for each state. */
  loadingLabel?: string;
  /** Text for each state. */
  doneLabel?: string;
  /** Milliseconds before done returns to idle. 0 keeps it. */
  resetAfter?: number;
  /** Same values as Button. */
  variant?: Button props;
  /** Same values as Button. */
  mode?: Button props;
  /** Same values as Button. */
  size?: Button props;
  className?: string;
  children?: React.ReactNode;
}
export interface FollowButtonProps {
  /** Controlled or starting state. */
  following?: boolean;
  /** Controlled or starting state. */
  defaultFollowing?: boolean;
  /** Runs when the state flips. */
  onChange?: (arg: any) => void;
  /** Text for each state. */
  followLabel?: string;
  /** Text for each state. */
  followingLabel?: string;
  /** Text for each state. */
  unfollowLabel?: string;
  /** Button height. */
  size?: "medium" | "small" | "xsmall";
  className?: string;
  children?: React.ReactNode;
}
export interface HoldButtonProps {
  /** Milliseconds to hold. */
  duration?: number;
  /** Runs when the hold finishes. */
  onConfirm?: () => void;
  /** Runs when the person lets go early. */
  onCancel?: () => void;
  /** Button text. The label is also the aria-label. */
  label?: string;
  /** Button text. The label is also the aria-label. */
  doneLabel?: string;
  /** Milliseconds before the Done state resets. 0 keeps it. */
  resetAfter?: number;
  /** Use error for deleting. */
  variant?: "primary" | "error" | "neutral";
  /** Button height and disabled state. */
  size?: ;
  /** Button height and disabled state. */
  disabled?: ;
  className?: string;
  children?: React.ReactNode;
}
export interface LikeButtonProps {
  /** Controlled or starting state. */
  liked?: boolean;
  /** Controlled or starting state. */
  defaultLiked?: boolean;
  /** Total likes. Leave it out to show only the heart. */
  count?: number;
  /** Runs when the state flips. */
  onChange?: (arg: any) => void;
  /** The aria-label, plus the count. */
  label?: string;
  /** 36 or 40px tall. */
  size?: "small" | "medium";
  className?: string;
  children?: React.ReactNode;
}
export interface PlayButtonProps {
  /** Controlled or starting state. */
  playing?: boolean;
  /** Controlled or starting state. */
  defaultPlaying?: boolean;
  /** Runs when you press it. */
  onChange?: (arg: any) => void;
  /** 0 to 100. Draws the ring. */
  progress?: number;
  /** 32, 40 or 56px. */
  size?: "small" | "medium" | "large";
  /** Look. */
  mode?: "filled" | "stroke" | "primary";
  /** Accessible names. */
  playLabel?: string;
  /** Accessible names. */
  pauseLabel?: string;
  className?: string;
  children?: React.ReactNode;
}
export interface RefreshButtonProps {
  /** Runs on click. A returned promise sets the spinning state. */
  onRefresh?: "()=>void" | "Promise";
  /** Control the spinning state yourself. */
  loading?: boolean;
  /** Add text. Without it the button is icon-only and the aria-label is "Refresh". */
  label?: string;
  /** Same values as Button. */
  variant?: Button props;
  /** Same values as Button. */
  mode?: Button props;
  /** Same values as Button. */
  size?: Button props;
  className?: string;
  children?: React.ReactNode;
}
export interface SendButtonProps {
  /** Runs on click. */
  onSend?: "()=>void" | "Promise";
  /** Control the state yourself. */
  status?: "idle" | "sending" | "sent";
  /** Control the state yourself. */
  defaultStatus?: "idle" | "sending" | "sent";
  /** Text for each state. */
  label?: string;
  /** Text for each state. */
  sendingLabel?: string;
  /** Text for each state. */
  sentLabel?: string;
  /** Milliseconds before Sent returns to idle. 0 keeps it. */
  resetAfter?: number;
  /** Same values as Button. */
  variant?: Button props;
  /** Same values as Button. */
  mode?: Button props;
  /** Same values as Button. */
  size?: Button props;
  /** Same values as Button. */
  disabled?: Button props;
  className?: string;
  children?: React.ReactNode;
}
export interface SlideToConfirmProps {
  /** Runs when the handle reaches the end. */
  onConfirm?: () => void;
  /** Track text. The label is also the aria-label. */
  label?: string;
  /** Track text. The label is also the aria-label. */
  confirmedLabel?: string;
  /** How far (0 to 1) counts as the end when you let go. */
  threshold?: number;
  /** Milliseconds before it slides back after confirming. 0 keeps it. */
  resetAfter?: number;
  /** Handle color. */
  variant?: "primary" | "error" | "neutral";
  /** Blocks dragging. */
  disabled?: boolean;
  className?: string;
  children?: React.ReactNode;
}
export interface SortButtonProps {
  /** Controlled or starting state. */
  direction?: "none" | "asc" | "desc";
  /** Controlled or starting state. */
  defaultDirection?: "none" | "asc" | "desc";
  /** Runs with the new direction. */
  onChange?: (arg: any) => void;
  /** Button text and the start of the aria-label. */
  label?: string;
  /** Include the not sorted step in the cycle. */
  allowNone?: boolean;
  /** Same values as Button. */
  variant?: Button props;
  /** Same values as Button. */
  mode?: Button props;
  /** Same values as Button. */
  size?: Button props;
  className?: string;
  children?: React.ReactNode;
}
export interface SplitButtonProps {
  /** Main button label. */
  children?: React.ReactNode;
  /** Menu items: label, icon, shortcut, disabled, divider. */
  items?: Dropdown items;
  /** Runs for the main button. */
  onClick?: () => void;
  /** Runs when a menu item is picked. */
  onSelect?: (arg: any) => void;
  /** Same values as Button. */
  variant?: Button props;
  /** Same values as Button. */
  mode?: Button props;
  /** Same values as Button. */
  size?: Button props;
  /** Blocks both parts. */
  loading?: boolean;
  /** Blocks both parts. */
  disabled?: boolean;
  /** aria-label of the arrow. */
  menuLabel?: string;
  /** Menu position and width. */
  align?: "start" | "end" / number;
  /** Menu position and width. */
  menuWidth?: "start" | "end" / number;
  className?: string;
  children?: React.ReactNode;
}
export interface UndoButtonProps {
  /** Runs on click or on the hotkey. */
  onUndo?: () => void;
  /** Shows the countdown ring and calls onExpire after this time. */
  seconds?: number;
  /** Runs when time runs out. */
  onExpire?: () => void;
  /** Button text. */
  label?: string;
  /** Shows a key hint, for example "⌘Z". Display only. */
  shortcut?: string;
  /** Listen for Ctrl or Cmd + Z. */
  hotkey?: boolean;
  /** Same values as Button. */
  variant?: Button props;
  /** Same values as Button. */
  mode?: Button props;
  /** Same values as Button. */
  size?: Button props;
  className?: string;
  children?: React.ReactNode;
}
export interface ToasterProps {
  /** Where the stack sits. */
  Toasterposition?: "top-left" | "top-center" | "top-right" | "bottom-left" | "bottom-center" | "bottom-right";
  /** Most messages shown at once. */
  Toasterlimit?: number;
  /** Place inside its container instead of the page corner. Used for previews. */
  Toasterinline?: boolean;
  /** Show a message. Same id updates it. duration is in ms and Infinity keeps it. action is {label, onClick}. */
  toastmessageoptions?: (arg: any) => id;
  /** Shortcuts that set status. */
  toastsuccess?: (arg: any) => id;
  /** Shortcuts that set status. */
  error?: (arg: any) => id;
  /** Shortcuts that set status. */
  warning?: (arg: any) => id;
  /** Shortcuts that set status. */
  info?: (arg: any) => id;
  /** Shows loading, then success or error. */
  toastpromisepromiseloadingsuccesserror?: => id;
  /** Close one message, or all when no id. */
  toastdismissid?: void;
  className?: string;
  children?: React.ReactNode;
}
export interface PasswordFieldProps {
  /** Four-bar meter and a live text: Weak, Fair, Good, Strong. */
  showStrength?: boolean;
  /** Checklist of rules, each marked done or to do. */
  showRules?: boolean;
  /** Shortest length that can pass. */
  minLength?: number;
  /** Works like a normal input. */
  value?: string / event;
  /** Works like a normal input. */
  defaultValue?: string / event;
  /** Works like a normal input. */
  onChange?: string / event;
  /** Same as Input. */
  size?: —;
  /** Same as Input. */
  hasError?: —;
  /** Same as Input. */
  disabled?: —;
  className?: string;
  children?: React.ReactNode;
}
export interface SearchFieldProps {
  /** Runs on Enter. */
  onSearch?: (arg: any) => void;
  /** Runs after the clear button or Escape. */
  onClear?: () => void;
  /** Swaps the icon for a spinner and sets aria-busy. */
  loading?: boolean;
  /** A hint such as "⌘K". It is decoration only. Bind the key yourself. */
  shortcut?: string;
  /** Works like a normal input. */
  value?: string / event;
  /** Works like a normal input. */
  defaultValue?: string / event;
  /** Works like a normal input. */
  onChange?: string / event;
  className?: string;
  children?: React.ReactNode;
}
export interface CopyFieldProps {
  /** The text shown and copied. */
  value?: string;
  /** Hides the value and adds a show/hide button. */
  masked?: boolean;
  /** Button text before and after. */
  copyLabel?: string;
  /** Button text before and after. */
  copiedLabel?: string;
  /** Runs after a successful copy. */
  onCopy?: (arg: any) => void;
  className?: string;
  children?: React.ReactNode;
}
export interface UsernameFieldProps {
  /** Return true when the name is free. */
  onCheck?: "(name)=>boolean" | "Promise<boolean>";
  /** Milliseconds to wait after typing. */
  debounce?: number;
  /** Length rules. */
  minLength?: number;
  /** Length rules. */
  maxLength?: number;
  /** Allowed characters. */
  pattern?: RegExp;
  /** Shown before the name. */
  prefix?: string;
  /** Replaces the default rule message. */
  invalidText?: string;
  className?: string;
  children?: React.ReactNode;
}
export interface PhoneFieldProps {
  /** For example "+919876543210". */
  value?: string (E.164);
  /** For example "+919876543210". */
  defaultValue?: string (E.164);
  /** details: { country, dial, national, valid }. */
  onChange?: (arg: any) => void;
  /** ISO code of the starting country. */
  defaultCountry?: string;
  /** Same as Input. */
  size?: —;
  /** Same as Input. */
  hasError?: —;
  /** Same as Input. */
  disabled?: —;
  className?: string;
  children?: React.ReactNode;
}
export interface NumberFieldProps {
  /** null means empty. */
  value?: "number" | "null";
  /** null means empty. */
  defaultValue?: "number" | "null";
  /** Runs with the checked value. */
  onChange?: "(number" | "null)=>void";
  /** Limits and the size of one step. */
  min?: number;
  /** Limits and the size of one step. */
  max?: number;
  /** Limits and the size of one step. */
  step?: number;
  /** Digits after the point. */
  precision?: number;
  /** Buttons on both sides, or none. */
  stepper?: "split" | "none";
  /** Text inside the field, such as $ or kg. */
  prefix?: React.ReactNode;
  /** Text inside the field, such as $ or kg. */
  suffix?: React.ReactNode;
  /** When false, an empty text goes back to the last value. */
  allowEmpty?: boolean;
  className?: string;
  children?: React.ReactNode;
}
export interface QuantityProps {
  /** Current count. */
  value?: number;
  /** Current count. */
  defaultValue?: number;
  /** Runs on every change. */
  onChange?: (arg: any) => void;
  /** Limits. */
  min?: number;
  /** Limits. */
  max?: number;
  /** Limits. */
  step?: number;
  /** Turns minus into a trash button at the lowest value. */
  onRemove?: () => void;
  /** 40 / 32px. */
  size?: "medium" | "small";
  className?: string;
  children?: React.ReactNode;
}
export interface UnitFieldProps {
  /** The choices. */
  units?: (string | {value,label})[];
  /** amount is a string so that "1." can be typed. */
  value?: { amount, unit };
  /** amount is a string so that "1." can be typed. */
  defaultValue?: { amount, unit };
  /** number is null when empty. */
  onChange?: (arg: any) => void;
  className?: string;
  children?: React.ReactNode;
}
export interface DurationFieldProps {
  /** Total seconds. */
  value?: "number(seconds)" | "null";
  /** Total seconds. */
  defaultValue?: "number(seconds)" | "null";
  /** Runs on every change. */
  onChange?: "(seconds" | "null)=>void";
  /** Which parts to show, for example ["m","s"]. */
  units?: ("h" | "m" | "s")[];
  /** Largest value of the first part. */
  maxHours?: number;
  className?: string;
  children?: React.ReactNode;
}
export interface TimeFieldProps {
  /** 24 hour text. */
  value?: "HH:MM";
  /** 24 hour text. */
  defaultValue?: "HH:MM";
  /** Empty while the time is not complete. */
  onChange?: (arg: any) => void;
  /** Set false for a 24 hour clock. */
  hour12?: boolean;
  /** Step for Up and Down on minutes. */
  minuteStep?: number;
  className?: string;
  children?: React.ReactNode;
}
export interface DateRangeProps {
  /** Dates. */
  value?: { from, to } | null;
  /** Dates. */
  defaultValue?: { from, to } | null;
  /** to is empty while the range is half picked. */
  onChange?: (arg: any) => void;
  /** Shortcuts on the left. false hides them. */
  presets?: {label, range}[] | false;
  /** Days outside are disabled. */
  min?: Date;
  /** Days outside are disabled. */
  max?: Date;
  /** Used for the text in the field. */
  locale?: string;
  /** Starts open. */
  defaultOpen?: boolean;
  className?: string;
  children?: React.ReactNode;
}
export interface MonthPickerProps {
  /** Chosen month. */
  value?: "YYYY-MM" | null;
  /** Chosen month. */
  defaultValue?: "YYYY-MM" | null;
  /** Runs when a month is picked. */
  onChange?: (arg: any) => void;
  /** Months outside are disabled. */
  min?: "YYYY-MM";
  /** Months outside are disabled. */
  max?: "YYYY-MM";
  /** Starts open. */
  defaultOpen?: boolean;
  className?: string;
  children?: React.ReactNode;
}
export interface ComboboxProps {
  /** The choices. */
  options?: { value, label, description?, icon?, disabled? }[];
  /** Chosen value. */
  value?: "string" | "null";
  /** Chosen value. */
  defaultValue?: "string" | "null";
  /** option is null for a custom value or a clear. */
  onChange?: (arg: any) => void;
  /** Use it to load options from a server. */
  onInputChange?: (arg: any) => void;
  /** Keep text that is not in the list. */
  allowCustom?: boolean;
  /** Spinner and "Loading…". */
  loading?: boolean;
  /** Your own matching. */
  filter?: (arg: any) => boolean;
  /** emptyText */
  emptyText?: —;
  /** clearable */
  clearable?: —;
  /** defaultOpen */
  defaultOpen?: —;
  className?: string;
  children?: React.ReactNode;
}
export interface TagInputProps {
  /** The tags. */
  value?: string[];
  /** The tags. */
  defaultValue?: string[];
  /** Runs on add and remove. */
  onChange?: (arg: any) => void;
  /** Shows a list while typing. */
  suggestions?: string[];
  /** Return true, or a message to show. */
  validate?: "(tag)=>true" | "string";
  /** Most tags allowed. */
  max?: number;
  /** Default is no duplicates, ignoring case. */
  allowDuplicates?: boolean;
  className?: string;
  children?: React.ReactNode;
}
export interface InlineEditProps {
  /** The saved text. */
  value?: string;
  /** The saved text. */
  defaultValue?: string;
  /** Throw an Error to show its message. */
  onSave?: "(text)=>void" | "Promise";
  /** Runs when editing is cancelled. */
  onCancel?: () => void;
  /** Return a message to block saving. */
  validate?: "(text)=>string" | "undefined";
  /** Textarea. */
  multiline?: boolean;
  /** When false, leaving the field cancels. */
  saveOnBlur?: boolean;
  /** placeholder */
  placeholder?: —;
  /** readOnly */
  readOnly?: —;
  /** disabled */
  disabled?: —;
  className?: string;
  children?: React.ReactNode;
}
export interface ShortcutFieldProps {
  /** For example "Ctrl+Shift+K". */
  value?: string;
  /** For example "Ctrl+Shift+K". */
  defaultValue?: string;
  /** Runs when a new shortcut is recorded or cleared. */
  onChange?: (arg: any) => void;
  /** Which key names to show. */
  platform?: "auto" | "mac" | "windows";
  /** Allow a key with no modifier (F1 to F12 are always allowed). */
  allowSingle?: boolean;
  /** Combos that are taken, with the name of the command. */
  reserved?: { [combo]: label };
  className?: string;
  children?: React.ReactNode;
}
export interface SignaturePadProps {
  /** type is "drawn" or "typed". */
  onChange?: (arg: any) => void;
  /** Pad height in pixels. The width fills the space. */
  height?: number;
  /** Shows the Draw and Type tabs. */
  allowType?: boolean;
  /** Pen width. */
  strokeWidth?: number;
  /** Text shown while empty. */
  placeholder?: string;
  /** disabled */
  disabled?: boolean;
  /** hasError */
  hasError?: boolean;
  className?: string;
  children?: React.ReactNode;
}
export interface VolumeControlProps {
  /** Volume. */
  value?: number (0 to 100);
  /** Volume. */
  defaultValue?: number (0 to 100);
  /** Runs while dragging. */
  onChange?: (arg: any) => void;
  /** Mute state. */
  muted?: boolean;
  /** Mute state. */
  defaultMuted?: boolean;
  /** Runs when mute changes. */
  onMutedChange?: (arg: any) => void;
  /** Arrow key step. */
  step?: number;
  /** Shows the percent. */
  showValue?: boolean;
  className?: string;
  children?: React.ReactNode;
}
declare const OpenUI: {
  Icon: React.ComponentType<IconProps>;
  Button: React.ComponentType<ButtonProps>;
  ButtonGroup: React.ComponentType<ButtonGroupProps>;
  CompactButton: React.ComponentType<CompactButtonProps>;
  FancyButton: React.ComponentType<FancyButtonProps>;
  LinkButton: React.ComponentType<LinkButtonProps>;
  Avatar: React.ComponentType<AvatarProps>;
  AvatarGroup: React.ComponentType<AvatarGroupProps>;
  AvatarGroupCompact: React.ComponentType<AvatarGroupCompactProps>;
  Badge: React.ComponentType<BadgeProps>;
  Banner: React.ComponentType<BannerProps>;
  DataTable: React.ComponentType<DataTableProps>;
  Divider: React.ComponentType<DividerProps>;
  Kbd: React.ComponentType<KbdProps>;
  ProgressBar: React.ComponentType<ProgressBarProps>;
  ProgressCircle: React.ComponentType<ProgressCircleProps>;
  Rating: React.ComponentType<RatingProps>;
  StatusBadge: React.ComponentType<StatusBadgeProps>;
  Tag: React.ComponentType<TagProps>;
  Alert: React.ComponentType<AlertProps>;
  Notification: React.ComponentType<NotificationProps>;
  Toast: React.ComponentType<ToastProps>;
  Tooltip: React.ComponentType<TooltipProps>;
  Label: React.ComponentType<LabelProps>;
  Hint: React.ComponentType<HintProps>;
  Input: React.ComponentType<InputProps>;
  Textarea: React.ComponentType<TextareaProps>;
  Checkbox: React.ComponentType<CheckboxProps>;
  Radio: React.ComponentType<RadioProps>;
  Switch: React.ComponentType<SwitchProps>;
  Slider: React.ComponentType<SliderProps>;
  Select: React.ComponentType<SelectProps>;
  DigitInput: React.ComponentType<DigitInputProps>;
  FileUpload: React.ComponentType<FileUploadProps>;
  FileFormatIcon: React.ComponentType<FileFormatIconProps>;
  ColorPicker: React.ComponentType<ColorPickerProps>;
  Datepicker: React.ComponentType<DatepickerProps>;
  Accordion: React.ComponentType<AccordionProps>;
  Breadcrumb: React.ComponentType<BreadcrumbProps>;
  SegmentedControl: React.ComponentType<SegmentedControlProps>;
  TabMenuHorizontal: React.ComponentType<TabMenuHorizontalProps>;
  TabMenuVertical: React.ComponentType<TabMenuVerticalProps>;
  DotStepper: React.ComponentType<DotStepperProps>;
  HorizontalStepper: React.ComponentType<HorizontalStepperProps>;
  VerticalStepper: React.ComponentType<VerticalStepperProps>;
  Pagination: React.ComponentType<PaginationProps>;
  Modal: React.ComponentType<ModalProps>;
  Drawer: React.ComponentType<DrawerProps>;
  Dropdown: React.ComponentType<DropdownProps>;
  Popover: React.ComponentType<PopoverProps>;
  CommandMenu: React.ComponentType<CommandMenuProps>;
  LineChart: React.ComponentType<LineChartProps>;
  AreaChart: React.ComponentType<AreaChartProps>;
  BarChart: React.ComponentType<BarChartProps>;
  DonutChart: React.ComponentType<DonutChartProps>;
  Sparkline: React.ComponentType<SparklineProps>;
  SocialButton: React.ComponentType<SocialButtonProps>;
  Spinner: React.ComponentType<SpinnerProps>;
  Skeleton: React.ComponentType<SkeletonProps>;
  EmptyState: React.ComponentType<EmptyStateProps>;
  Card: React.ComponentType<CardProps>;
  StatTile: React.ComponentType<StatTileProps>;
  CopyButton: React.ComponentType<CopyButtonProps>;
  DownloadButton: React.ComponentType<DownloadButtonProps>;
  FollowButton: React.ComponentType<FollowButtonProps>;
  HoldButton: React.ComponentType<HoldButtonProps>;
  LikeButton: React.ComponentType<LikeButtonProps>;
  PlayButton: React.ComponentType<PlayButtonProps>;
  RefreshButton: React.ComponentType<RefreshButtonProps>;
  SendButton: React.ComponentType<SendButtonProps>;
  SlideToConfirm: React.ComponentType<SlideToConfirmProps>;
  SortButton: React.ComponentType<SortButtonProps>;
  SplitButton: React.ComponentType<SplitButtonProps>;
  UndoButton: React.ComponentType<UndoButtonProps>;
  Toaster: React.ComponentType<ToasterProps>;
  PasswordField: React.ComponentType<PasswordFieldProps>;
  SearchField: React.ComponentType<SearchFieldProps>;
  CopyField: React.ComponentType<CopyFieldProps>;
  UsernameField: React.ComponentType<UsernameFieldProps>;
  PhoneField: React.ComponentType<PhoneFieldProps>;
  NumberField: React.ComponentType<NumberFieldProps>;
  Quantity: React.ComponentType<QuantityProps>;
  UnitField: React.ComponentType<UnitFieldProps>;
  DurationField: React.ComponentType<DurationFieldProps>;
  TimeField: React.ComponentType<TimeFieldProps>;
  DateRange: React.ComponentType<DateRangeProps>;
  MonthPicker: React.ComponentType<MonthPickerProps>;
  Combobox: React.ComponentType<ComboboxProps>;
  TagInput: React.ComponentType<TagInputProps>;
  InlineEdit: React.ComponentType<InlineEditProps>;
  ShortcutField: React.ComponentType<ShortcutFieldProps>;
  SignaturePad: React.ComponentType<SignaturePadProps>;
  VolumeControl: React.ComponentType<VolumeControlProps>;
};
export default OpenUI;
