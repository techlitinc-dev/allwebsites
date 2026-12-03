import Products from './Products';

/** Legacy /courses route mapping to unified Products view. */
export default function Courses() {
  return <Products initialTab="courses" />;
}
