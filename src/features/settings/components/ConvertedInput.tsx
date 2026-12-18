import { useState } from 'react';
import { precise } from '../../../shared/precise';

interface ConvertedInputProps {
  label: string;
  /** In the stored unit */
  value: number;
  toShown: (stored: number) => number;
  toStored: (shown: number) => number;
  onChange: (stored: number) => void;
  step: string;
  className: string;
}

/**
 * A number that is stored in another unit than it is shown. The field keeps the typed text while it has focus, because converting
 * back and forth would rewrite it during typing.
 */
export function ConvertedInput({ label, value, toShown, toStored, onChange, step, className }: ConvertedInputProps) {
  const [text, setText] = useState<string | null>(null);
  const shown = String(precise.round(toShown(value), 3));
  return (
    <input
      type="number" step={step} aria-label={label} className={className} value={text ?? shown}
      onFocus={() => setText(shown)}
      onBlur={() => setText(null)}
      onChange={event => {
        setText(event.target.value);
        const number = parseFloat(event.target.value);
        if (number > 0) onChange(toStored(number));
      }}
    />
  );
}
