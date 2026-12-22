import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { Link, type LinkProps } from "react-router-dom";
import { playClick, playHover } from "../../lib/sfx";

export type PixelButtonVariant = "primary" | "secondary" | "ghost";
export type PixelButtonSize = "sm" | "md" | "lg";

interface SharedProps {
  readonly variant?: PixelButtonVariant;
  readonly size?: PixelButtonSize;
  readonly fullWidth?: boolean;
  readonly silent?: boolean;
  readonly className?: string;
  readonly children: ReactNode;
}

type AsButton = SharedProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & {
    readonly to?: never;
    readonly href?: never;
  };

type AsRouterLink = SharedProps &
  Omit<LinkProps, "className" | "children"> & {
    readonly to: string;
    readonly href?: never;
  };

type AsAnchor = SharedProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "children"> & {
    readonly href: string;
    readonly to?: never;
  };

export type PixelButtonProps = AsButton | AsRouterLink | AsAnchor;

const VARIANT_CLASSES: Readonly<Record<PixelButtonVariant, string>> = {
  primary: "bg-ink text-on-ink border-2 border-ink hover:bg-ink-80 active:bg-ink",
  secondary:
    "bg-ink-10 text-ink border-2 border-ink hover:bg-ink-20 active:bg-ink-10",
  ghost:
    "bg-transparent text-ink border-2 border-transparent hover:bg-ink-10 hover:border-ink-20 active:bg-ink-5",
};

const SIZE_CLASSES: Readonly<Record<PixelButtonSize, string>> = {
  sm: "min-h-9 px-4 text-sm font-semibold",
  md: "min-h-[50px] px-6 text-base font-bold",
  lg: "min-h-[60px] px-8 text-lg font-extrabold",
};

function composeClasses(
  variant: PixelButtonVariant,
  size: PixelButtonSize,
  fullWidth: boolean,
  className?: string,
): string {
  return [
    "inline-flex items-center justify-center gap-2.5 cursor-pointer select-none",
    "transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    fullWidth ? "w-full" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");
}

export function PixelButton(props: PixelButtonProps) {
  const {
    variant = "primary",
    size = "md",
    fullWidth = false,
    silent = false,
    className,
    children,
  } = props;

  const classes = composeClasses(variant, size, fullWidth, className);

  if ("to" in props && props.to !== undefined) {
    const {
      variant: _v,
      size: _s,
      fullWidth: _f,
      silent: _si,
      className: _c,
      children: _ch,
      onClick,
      onMouseEnter,
      ...rest
    } = props;

    return (
      <Link
        {...rest}
        className={classes}
        onMouseEnter={(e) => {
          if (!silent) playHover();
          onMouseEnter?.(e);
        }}
        onClick={(e) => {
          if (!silent) playClick();
          onClick?.(e);
        }}
      >
        {children}
      </Link>
    );
  }

  if ("href" in props && props.href !== undefined) {
    const {
      variant: _v,
      size: _s,
      fullWidth: _f,
      silent: _si,
      className: _c,
      children: _ch,
      onClick,
      onMouseEnter,
      ...rest
    } = props;

    return (
      <a
        {...rest}
        className={classes}
        onMouseEnter={(e) => {
          if (!silent) playHover();
          onMouseEnter?.(e);
        }}
        onClick={(e) => {
          if (!silent) playClick();
          onClick?.(e);
        }}
      >
        {children}
      </a>
    );
  }

  const {
    variant: _v,
    size: _s,
    fullWidth: _f,
    silent: _si,
    className: _c,
    children: _ch,
    type = "button",
    onClick,
    onMouseEnter,
    ...rest
  } = props;

  return (
    <button
      {...rest}
      type={type}
      className={classes}
      onMouseEnter={(e) => {
        if (!silent && !rest.disabled) playHover();
        onMouseEnter?.(e);
      }}
      onClick={(e) => {
        if (!silent && !rest.disabled) playClick();
        onClick?.(e);
      }}
    >
      {children}
    </button>
  );
}
