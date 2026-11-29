"use client";

import { useState, type FormEvent, type ReactNode } from "react";

type Props = {
  className?: string;
  /** Class for the confirmation line shown after submitting. */
  doneClassName?: string;
  labelledBy?: string;
  /** What the confirmation says the request would do. */
  done: string;
  children: ReactNode;
};

/**
 * Proposal forms never send anything, but they should still answer when
 * someone tries them: on submit the page says what would have happened.
 */
export default function PreviewForm({ className, doneClassName, labelledBy, done, children }: Props) {
  const [sent, setSent] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
  };

  return (
    <form className={className} aria-labelledby={labelledBy} onSubmit={onSubmit}>
      {children}
      <p className={doneClassName} role="status" hidden={!sent}>
        {sent ? done : ""}
      </p>
    </form>
  );
}
