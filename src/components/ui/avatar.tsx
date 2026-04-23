import * as React from "react"

import { cn } from "../../lib/utils"

const Avatar = React.forwardRef<
  HTMLSpanElement,
  React.HTMLAttributes<HTMLSpanElement> & { src?: string }
>(({ className, src, ...props }, ref) => {
  return (
    <span
      ref={ref}
      className={cn(
        "relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full",
        className
      )}
      {...props}
    >
      {src ? (
        <img
          src={src}
          alt="Avatar"
          className="aspect-square h-full w-full"
        />
      ) : (
        <span
          className={cn(
            "flex h-full w-full items-center justify-center rounded-full bg-muted",
            className
          )}
        >
          <svg
            className="h-5 w-5 text-muted-foreground"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
          </svg>
        </span>
      )}
    </span>
  )
})
Avatar.displayName = "Avatar"

export { Avatar }
