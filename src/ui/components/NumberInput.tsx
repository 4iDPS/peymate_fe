import React, { forwardRef, useEffect, useState } from 'react';
import ReactCurrencyInput from 'react-currency-input-field';
import { cn } from '@/lib/utils';
import { CurrencyInputProps } from 'react-currency-input-field/src/components/CurrencyInputProps';
import Decimal from 'decimal.js';

export type NumberInputProps = Omit<
  CurrencyInputProps,
  'value' | 'onChange' | 'onBlur' | 'decimalsLimit'
> & {
  value: Decimal;
  decimalsLimit?: number;
  onBlur?: (value: Decimal) => void;
  onCustomFocus?: () => void;
  error?: boolean;
};

const NumberInput = forwardRef<HTMLInputElement, NumberInputProps>(props => {
  const { value, decimalsLimit = 2, onBlur, className, disabled, error, ...rest } = props;

  const [_value, _setValue] = useState<string>('0');

  // the useEffect is needed to sync with react-hook-form xd
  useEffect(() => {
    // typeguards to check field.value must be decimal instance
    if ((value as unknown) instanceof Decimal) {
      _setValue(value?.toFixed(decimalsLimit).toString() ?? '');
      return;
    }

    console.error('FormCurrencyInput: field value must be a Decimal instance');
  }, [value, decimalsLimit]);

  return (
    <div className={cn('w-full', className)}>
      <ReactCurrencyInput
        value={_value}
        className={cn(
          {
            'bg-gray-800 text-gray-500': disabled,
            'focus:outline-error-dark': error,
          },
          'flex justify-center items-center w-full bg-transparent text-tg-title outline-none shadow-none text-base font-normal transition-colors',
        )}
        onValueChange={(_, __, values) => {
          _setValue(values?.value || '0');
        }}
        onFocus={() => {
          if (new Decimal(_value || '0').eq(0)) {
            _setValue('');
          }
        }}
        onBlur={() => {
          const newValue = new Decimal(_value || '0');

          if (onBlur) onBlur(newValue);
        }}
        decimalsLimit={decimalsLimit}
        decimalScale={decimalsLimit}
        disabled={disabled || !!rest['aria-readonly']}
        {...rest}
      />
    </div>
  );
});

NumberInput.displayName = 'NumberInput';

export default NumberInput;
