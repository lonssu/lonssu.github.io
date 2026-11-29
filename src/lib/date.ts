const enDateFormat = new Intl.DateTimeFormat('en-US', { dateStyle: 'long' });
const filDateFormat = new Intl.DateTimeFormat('fil-PH', { dateStyle: 'long' });

function formatDate(date: Date, locale: 'en' | 'fil' = 'en'): string {
  return (locale === 'fil' ? filDateFormat : enDateFormat).format(date);
}

export { formatDate };
