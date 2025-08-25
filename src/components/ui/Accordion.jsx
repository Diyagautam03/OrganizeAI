import classNames from "classnames";
import { ChevronDownIcon } from "lucide-react";
import { Accordion } from "radix-ui";
import React from "react";

export const AccordionTrigger = React.forwardRef(
  ({ children, className, actionButtons, ...props }, forwardedRef) => (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-2 ">
      <Accordion.Trigger
        className={classNames("AccordionTrigger", className)}
        {...props}
        ref={forwardedRef}
      >
        {children}
      </Accordion.Trigger>
      <div className="flex items-center">
        {actionButtons}
        <ChevronDownIcon
          className="AccordionChevron text-foreground/50 mr-2 min-w-10"
          aria-hidden
        />
      </div>
    </div>
  )
);

export const AccordionContent = React.forwardRef(
  ({ children, className, ...props }, forwardedRef) => (
    <Accordion.Content
      className={classNames("AccordionContent", className)}
      {...props}
      ref={forwardedRef}
    >
      <div className="AccordionContentText">{children}</div>
    </Accordion.Content>
  )
);
