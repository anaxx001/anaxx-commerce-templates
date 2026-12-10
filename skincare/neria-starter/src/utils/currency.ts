import { storeConfig } from '../config/store-config';

/** Nigerian Naira — whole amounts, no decimals unless the value is fractional. */
const naira = new Intl.NumberFormat(storeConfig.locale, {
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

export const formatPrice = (amount: number): string => {
  if (!Number.isFinite(amount)) return `${storeConfig.currencySymbol}0`;
  return `${storeConfig.currencySymbol}${naira.format(amount)}`;
};

export const formatPriceCompact = (amount: number): string => formatPrice(amount);
