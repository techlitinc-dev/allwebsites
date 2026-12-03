import type { Route } from '@/store/StoreContext';

export function routeToUrl(r: Route): string {
  switch (r.name) {
    case 'home': return '#/';
    case 'venture': return `#/venture/${encodeURIComponent(r.slug)}`;
    case 'products': return r.tab ? `#/products/${encodeURIComponent(r.tab)}` : '#/products';
    case 'shop': return r.category ? `#/products/${encodeURIComponent(r.category)}` : '#/products';
    case 'product': return `#/product/${encodeURIComponent(r.slug)}`;
    case 'courses': return '#/products/courses';
    case 'course': return `#/course/${encodeURIComponent(r.slug)}`;
    case 'post': return `#/blog/${encodeURIComponent(r.slug)}`;
    case 'order-confirmation': return `#/order/${encodeURIComponent(r.orderId)}`;
    case 'contact': return r.tab ? `#/contact/${encodeURIComponent(r.tab)}` : '#/contact';
    case 'mentorship': return '#/contact/mentorship';
    default: return `#/${r.name}`;
  }
}

export function urlToRoute(hash: string): Route | null {
  const path = hash.replace(/^#\/?/, '').replace(/\/$/, '');
  const [segment, ...rest] = path.split('/');
  const slug = rest[0] ? decodeURIComponent(rest[0]) : '';

  switch (segment) {
    case '': return { name: 'home' };
    case 'about': return { name: 'about' };
    case 'founder': return { name: 'founder' };
    case 'ventures': return { name: 'ventures' };
    case 'venture': return slug ? { name: 'venture', slug } : null;
    case 'products': return rest[0] ? { name: 'products', tab: decodeURIComponent(rest[0]) } : { name: 'products' };
    case 'shop': return rest[0] ? { name: 'products', tab: decodeURIComponent(rest[0]) } : { name: 'products', tab: 'shop' };
    case 'product': return slug ? { name: 'product', slug } : null;
    case 'cart': return { name: 'cart' };
    case 'checkout': return { name: 'checkout' };
    case 'order': return slug ? { name: 'order-confirmation', orderId: slug } : null;
    case 'courses': return { name: 'products', tab: 'courses' };
    case 'course': return slug ? { name: 'course', slug } : null;
    case 'mentorship': return { name: 'contact', tab: 'mentorship' };
    case 'blog': return slug ? { name: 'post', slug } : { name: 'blog' };
    case 'testimonials': return { name: 'testimonials' };
    case 'gallery': return { name: 'gallery' };
    case 'contact': return rest[0] ? { name: 'contact', tab: decodeURIComponent(rest[0]) } : { name: 'contact' };
    case 'careers': return { name: 'careers' };
    case 'privacy': return { name: 'privacy' };
    case 'terms': return { name: 'terms' };
    default: return null;
  }
}
