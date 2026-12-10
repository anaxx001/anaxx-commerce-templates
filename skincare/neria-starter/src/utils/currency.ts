import { brand } from '../config/brand';

export const formatPrice = (amount: number): string => {
  // Nigerian Naira - no decimal places for whole amounts
  return `${brand.currencySymbol}${amount.toLocaleString('en-NG')}`;
};

export const formatPriceCompact = (amount: number): string => {
  return `${brand.currencySymbol}${amount.toLocaleString('en-NG')}`;
};
