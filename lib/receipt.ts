export type Item = { name: string; pence: number };

export const sample = 'Fresh milk £1.40\nBananas 0.95\nWholemeal bread 1.25\nTotal £3.60';

// Prices are positive line totals. Rules intentionally cover a narrow input format.
export function parseReceipt(text: string) {
  const items: Item[] = [];
  const errors: string[] = [];
  let stated: number | undefined;
  text.split(/\r?\n/).forEach((line, index) => {
    if (!line.trim()) return;
    const match = /^(.+?)\s+£?(\d{1,5})\.(\d{2})$/.exec(line.trim());
    const label = 'Line ' + (index + 1);
    if (!match) {
      errors.push(label + ' needs a name and a price like 1.25.');
      return;
    }
    const [, name, pounds, pennies] = match;
    const pence = Number(pounds) * 100 + Number(pennies);
    if (/^total:?$/i.test(name)) {
      if (stated !== undefined) errors.push(label + ' repeats the total.');
      stated = pence;
    } else if (pence === 0 || /^(?:total|sub\s?total|vat|tax|cash|change|discount|card|balance)\b/i.test(name)) {
      errors.push(label + ' needs a positive item price. Omit payment and summary lines.');
    } else {
      items.push({ name, pence });
    }
  });
  const sum = items.reduce((total, row) => total + row.pence, 0);
  if (stated !== undefined && sum !== stated) {
    errors.push('The items add up to ' + gbp(sum) + '. Check the total of ' + gbp(stated) + '.');
  }
  return { items, errors, sum, canSave: items.length > 0 && !errors.length };
}

export function gbp(pence: number) {
  return '£' + Math.floor(pence / 100) + '.' + String(pence % 100).padStart(2, '0');
}
