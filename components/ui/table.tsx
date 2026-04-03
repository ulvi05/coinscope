"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Renders a responsive table wrapped in a horizontally scrollable container.
 *
 * Combines default Tailwind classes with an optional `className` and forwards remaining props to the underlying `<table>`.
 *
 * @returns A JSX element containing a `<table>` with merged classes inside a scrollable container.
 */
function Table({ className, ...props }: React.ComponentProps<"table">) {
  return (
    <div
      data-slot="table-container"
      className="relative w-full overflow-x-auto"
    >
      <table
        data-slot="table"
        className={cn("w-full caption-bottom text-sm", className)}
        {...props}
      />
    </div>
  );
}

/**
 * Renders a table header element with default row bottom border styling.
 *
 * @param className - Optional additional CSS class names merged with the default header classes.
 * @param props - Additional native `thead` props forwarded to the element.
 * @returns The rendered `<thead>` element with default header row styling and any provided props.
 */
function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
  return (
    <thead
      data-slot="table-header"
      className={cn("[&_tr]:border-b", className)}
      {...props}
    />
  );
}

/**
 * Renders a <tbody> element with default row styling and optional additional classes.
 *
 * @param className - Additional CSS class names to merge with the component's default classes
 * @param props - Remaining props are forwarded to the underlying `<tbody>` element
 * @returns The rendered `<tbody>` JSX element
 */
function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  return (
    <tbody
      data-slot="table-body"
      className={cn("[&_tr:last-child]:border-0", className)}
      {...props}
    />
  );
}

/**
 * Renders a styled `<tfoot>` element used as the table footer.
 *
 * @param className - Additional CSS class names merged with the component's default styling
 * @param props - Additional props forwarded to the underlying `<tfoot>` element
 * @returns The rendered `<tfoot>` element
 */
function TableFooter({ className, ...props }: React.ComponentProps<"tfoot">) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn(
        "border-t bg-muted/50 font-medium [&>tr]:last:border-b-0",
        className
      )}
      {...props}
    />
  );
}

/**
 * Renders a table row (<tr>) element with default row styling and any provided props and classes merged.
 *
 * @returns A `<tr>` element with the component's default classes, `data-slot="table-row"`, and any forwarded props applied.
 */
function TableRow({ className, ...props }: React.ComponentProps<"tr">) {
  return (
    <tr
      data-slot="table-row"
      className={cn(
        "border-b transition-colors hover:bg-muted/50 has-aria-expanded:bg-muted/50 data-[state=selected]:bg-muted",
        className
      )}
      {...props}
    />
  );
}

/**
 * Renders a styled table header cell (`<th>`) with default Tailwind classes and an optional `className`.
 *
 * @returns The rendered `<th>` element with the default and provided classes applied and all other props forwarded.
 */
function TableHead({ className, ...props }: React.ComponentProps<"th">) {
  return (
    <th
      data-slot="table-head"
      className={cn(
        "h-10 px-2 text-left align-middle font-medium whitespace-nowrap text-foreground [&:has([role=checkbox])]:pr-0",
        className
      )}
      {...props}
    />
  );
}

/**
 * Render a table cell element with base styling and optional additional classes.
 *
 * @param className - Additional CSS class names to merge with the component's default classes
 * @returns A `<td>` element with default Tailwind classes merged with `className` and all other props forwarded
 */
function TableCell({ className, ...props }: React.ComponentProps<"td">) {
  return (
    <td
      data-slot="table-cell"
      className={cn(
        "p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0",
        className
      )}
      {...props}
    />
  );
}

/**
 * Renders a table caption with default top margin and muted text styling while merging any provided `className`.
 *
 * @returns The rendered `<caption>` element.
 */
function TableCaption({
  className,
  ...props
}: React.ComponentProps<"caption">) {
  return (
    <caption
      data-slot="table-caption"
      className={cn("mt-4 text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}

export {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
};
