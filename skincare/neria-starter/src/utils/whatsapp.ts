import { contact, brand } from '../config/brand';
import type { CartItem, CustomerDetails } from '../types';
import { formatPrice } from './currency';

export interface OrderPayload {
  customer: CustomerDetails;
  items: CartItem[];
  subtotal: number;
}

const line = (label: string, value: string) => `${label}: ${value}`;

export function buildWhatsAppMessage({ customer, items, subtotal }: OrderPayload): string {
  const parts: string[] = [];

  parts.push(`Hello ${brand.name}, I'd like to place an order.`);
  parts.push('');
  parts.push('*CUSTOMER DETAILS*');
  parts.push(line('Name', customer.fullName || '—'));
  if (customer.phone) parts.push(line('Phone', customer.phone));
  if (customer.email) parts.push(line('Email', customer.email));

  const addressBits = [customer.address, customer.city, customer.state].filter(Boolean);
  if (addressBits.length > 0) {
    parts.push(line('Delivery Address', addressBits.join(', ')));
  }

  parts.push('');
  parts.push('*ORDER ITEMS*');

  items.forEach((item, index) => {
    const optionStr = item.selectedOptions
      ? Object.entries(item.selectedOptions)
          .filter(([k]) => k.toLowerCase() !== 'size')
          .map(([k, v]) => `${k}: ${v}`)
          .join(', ')
      : '';
    const variantLine = optionStr ? ` (${optionStr})` : '';
    parts.push(`${index + 1}. ${item.name}${variantLine}`);
    parts.push(`   Size: ${item.size}`);
    parts.push(`   Qty: ${item.quantity}`);
    parts.push(`   Unit Price: ${formatPrice(item.price)}`);
    parts.push(`   Line Total: ${formatPrice(item.price * item.quantity)}`);
  });

  parts.push('');
  parts.push(line('Subtotal', formatPrice(subtotal)));
  parts.push('');
  parts.push('Delivery: To be confirmed');
  parts.push('Total: To be confirmed (including delivery)');

  if (customer.notes && customer.notes.trim()) {
    parts.push('');
    parts.push(line('Notes', customer.notes.trim()));
  }

  parts.push('');
  parts.push('Thank you. Please confirm availability and delivery details.');

  return parts.join('\n');
}

/**
 * Short, single-product message used by the card and product-page order links.
 * Product name and price are prefilled so the vendor never has to ask.
 */
export function buildProductOrderMessage(product: {
  name: string;
  price: number;
  stockLabel?: string;
}): string {
  const parts: string[] = [];
  parts.push(`Hello ${brand.name}, I'd like to order the ${product.name} (${formatPrice(product.price)}).`);
  parts.push('');
  parts.push('Please confirm availability and delivery.');
  return parts.join('\n');
}

export function getProductOrderLink(product: { name: string; price: number; stockLabel?: string }): string {
  return getWhatsAppLink(buildProductOrderMessage(product));
}

export function buildWhatsAppUrl(message: string): string {
  const phone = contact.whatsappNumber.replace(/[^0-9]/g, '');
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${phone}?text=${encoded}`;
}

export function getWhatsAppLink(message?: string): string {
  const phone = contact.whatsappNumber.replace(/[^0-9]/g, '');
  if (message) {
    return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  }
  return `https://wa.me/${phone}`;
}

export function isWhatsAppConfigured(): boolean {
  const num = contact.whatsappNumber.replace(/[^0-9]/g, '');
  // The placeholder number is 2348000000000 (13 digits starting with 2348000000000)
  return Boolean(num) && num !== '2348000000000' && num.length >= 10;
}
