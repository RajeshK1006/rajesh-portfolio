/** Hidden until focused with Tab. Lets keyboard users jump past the nav. */
export function SkipLink({ targetId = 'main' }: { targetId?: string }) {
  return (
    <a
      href={`#${targetId}`}
      className="fixed top-[-60px] left-4 z-[60] rounded-lg bg-primary px-4 py-2.5 font-semibold text-primary-foreground transition-[top] focus:top-4"
    >
      Skip to content
    </a>
  )
}
