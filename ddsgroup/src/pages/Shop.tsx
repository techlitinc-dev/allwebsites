import Products from './Products';

/** Legacy /shop route mapping to unified Products view. */
export default function Shop({ initialCategory }: { initialCategory?: string }) {
  return <Products initialTab={initialCategory ?? 'all'} />;
}
