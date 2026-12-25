import wordmark from "./wordmark.png"

/**
 * The new session screen's wordmark, kept as a faint watermark behind the composer.
 */
export function NewSessionWordmark() {
  return (
    <div
      data-component="new-session-wordmark"
      aria-hidden="true"
      class="pointer-events-none mx-auto w-full max-w-[720px] text-v2-background-bg-inverse"
    >
      <div data-slot="wordmark-box" class="relative mx-auto aspect-[1479/300] w-4/5">
        <div
          class="size-full bg-current opacity-[0.16]"
          style={{
            "-webkit-mask-image": `url(${wordmark})`,
            "-webkit-mask-position": "center",
            "-webkit-mask-repeat": "no-repeat",
            "-webkit-mask-size": "100% 100%",
            "mask-image": `url(${wordmark})`,
            "mask-position": "center",
            "mask-repeat": "no-repeat",
            "mask-size": "100% 100%",
          }}
        />
      </div>
    </div>
  )
}
