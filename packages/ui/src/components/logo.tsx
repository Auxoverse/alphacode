import { type ComponentProps } from "solid-js"
import {
  ALPHA_MARK_PATH,
  ALPHA_MARK_VIEW_BOX,
  ALPHA_WORDMARK_PATH,
  ALPHA_WORDMARK_VIEW_BOX,
} from "../assets/brand"

export const Mark = (props: { class?: string }) => {
  return (
    <svg
      data-component="logo-mark"
      classList={{ [props.class ?? ""]: !!props.class }}
      viewBox={ALPHA_MARK_VIEW_BOX}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path data-slot="logo-logo-mark" d={ALPHA_MARK_PATH} fill="var(--icon-strong-base)" />
    </svg>
  )
}

export const Splash = (props: Pick<ComponentProps<"svg">, "ref" | "class">) => {
  return (
    <svg
      ref={props.ref}
      data-component="logo-splash"
      classList={{ [props.class ?? ""]: !!props.class }}
      viewBox={ALPHA_MARK_VIEW_BOX}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d={ALPHA_MARK_PATH} fill="var(--icon-base)" />
    </svg>
  )
}

export const Logo = (props: { class?: string }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={ALPHA_WORDMARK_VIEW_BOX}
      fill="none"
      classList={{ [props.class ?? ""]: !!props.class }}
    >
      <path d={ALPHA_WORDMARK_PATH} fill="var(--icon-base)" />
    </svg>
  )
}
