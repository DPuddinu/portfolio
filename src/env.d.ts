/// <reference types="astro/client" />

declare module '*.css' {}

declare namespace astroHTML.JSX {
  interface HTMLAttributes {
    popover?: boolean | string | undefined | null;
  }

  interface ButtonHTMLAttributes {
    popovertarget?: string | undefined | null;
    popovertargetaction?: 'hide' | 'show' | 'toggle' | undefined | null;
    command?:
      | 'show-modal'
      | 'close'
      | 'request-close'
      | 'show-popover'
      | 'hide-popover'
      | 'toggle-popover'
      | (string & {})
      | undefined
      | null;
    commandfor?: string | undefined | null;
  }
}
