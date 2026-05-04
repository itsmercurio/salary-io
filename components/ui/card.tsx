import type { HTMLAttributes, ReactNode } from "react";

export type CardProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
};

export function Card({ className = "", children, ...props }: CardProps) {
  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border border-zinc-200/70 bg-white/70 p-6 shadow-sm shadow-zinc-950/[0.03] backdrop-blur-sm transition-[border-color,box-shadow,transform,background-color] duration-200 ease-out hover:-translate-y-0.5 hover:border-zinc-300/90 hover:shadow-md hover:shadow-zinc-950/[0.06] dark:border-white/10 dark:bg-zinc-950/40 dark:shadow-black/20 dark:hover:border-white/18 dark:hover:bg-zinc-950/55 ${className}`.trim()}
      {...props}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-accent/[0.06] via-transparent to-transparent opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100 dark:from-accent/[0.12]"
      />
      <div className="relative">{children}</div>
    </div>
  );
}

export type CardHeaderProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
};

export function CardHeader({ className = "", children, ...props }: CardHeaderProps) {
  return (
    <div className={`mb-4 flex flex-col gap-1 ${className}`.trim()} {...props}>
      {children}
    </div>
  );
}

export type CardTitleProps = HTMLAttributes<HTMLHeadingElement> & {
  children: ReactNode;
};

export function CardTitle({ className = "", children, ...props }: CardTitleProps) {
  return (
    <h3 className={`text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 ${className}`.trim()} {...props}>
      {children}
    </h3>
  );
}

export type CardDescriptionProps = HTMLAttributes<HTMLParagraphElement> & {
  children: ReactNode;
};

export function CardDescription({ className = "", children, ...props }: CardDescriptionProps) {
  return (
    <p className={`text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 ${className}`.trim()} {...props}>
      {children}
    </p>
  );
}

export type CardFooterProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
};

export function CardFooter({ className = "", children, ...props }: CardFooterProps) {
  return (
    <div className={`mt-5 flex flex-wrap items-center gap-2 ${className}`.trim()} {...props}>
      {children}
    </div>
  );
}
