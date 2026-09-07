"use client";

import { cn } from "@pizza/ui/lib/utils";
import { useRef, useState, type KeyboardEvent } from "react";
import { sanitizeCode } from "../lib/sanitizeCode";

interface ICodeInputProps {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  length: number;
  disabled?: boolean;
  invalid?: boolean;
  autoFocus?: boolean;
}

const CodeInput = ({
  id,
  value,
  onChange,
  length,
  disabled,
  invalid,
  autoFocus,
}: ICodeInputProps) => {
  const inputsRef = useRef<Array<HTMLInputElement | null>>([]);
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);
  const digits = Array.from({ length }, (_, index) => value[index] ?? "");

  function focusInput(index: number) {
    inputsRef.current[index]?.focus();
  }

  function handleChange(index: number, raw: string) {
    const sanitized = sanitizeCode(raw, length);

    if (sanitized.length > 1 && (index === 0 || sanitized.length === length)) {
      onChange(sanitized);
      focusInput(Math.min(sanitized.length, length) - 1);
      return;
    }

    const digit = sanitized.slice(-1);
    const nextDigits = [...digits];
    nextDigits[index] = digit;
    onChange(nextDigits.join(""));

    if (digit && index < length - 1) {
      focusInput(index + 1);
    }
  }

  function handleKeyDown(
    index: number,
    event: KeyboardEvent<HTMLInputElement>,
  ) {
    if (event.key === "Backspace" && !digits[index] && index > 0) {
      event.preventDefault();
      onChange(value.slice(0, index - 1));
      focusInput(index - 1);
    }

    if (event.key === "ArrowLeft" && index > 0) {
      event.preventDefault();
      focusInput(index - 1);
    }

    if (event.key === "ArrowRight" && index < length - 1) {
      event.preventDefault();
      focusInput(index + 1);
    }
  }

  return (
    <div className="flex justify-center gap-4">
      {Array.from({ length }, (_, index) => {
        const digit = digits[index];
        const isActive = focusedIndex === index && !disabled;

        return (
          <div key={index} className="relative">
            <input
              ref={(element) => {
                inputsRef.current[index] = element;
              }}
              id={index === 0 ? id : undefined}
              value={digit}
              inputMode="numeric"
              autoComplete={index === 0 ? "one-time-code" : "off"}
              autoFocus={autoFocus && index === 0}
              maxLength={length}
              disabled={disabled}
              aria-invalid={invalid}
              aria-label={`Цифра ${index + 1} из ${length}`}
              className={cn(
                "size-[54px] rounded-[10px] border border-[#efefef] bg-surface text-center text-[22px] font-semibold text-foreground outline-none transition-colors",
                isActive && "border-primary",
                invalid && "border-destructive",
              )}
              onChange={(event) => handleChange(index, event.target.value)}
              onKeyDown={(event) => handleKeyDown(index, event)}
              onFocus={() => setFocusedIndex(index)}
              onBlur={() =>
                setFocusedIndex((current) =>
                  current === index ? null : current,
                )
              }
            />
            {!digit && !isActive ? (
              <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <span className="size-1.5 rounded-full bg-foreground-placeholder" />
              </span>
            ) : null}
          </div>
        );
      })}
    </div>
  );
};

export { CodeInput };
