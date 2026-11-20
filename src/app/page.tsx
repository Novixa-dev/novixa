import { redirect } from 'next/navigation';

// Never reached in normal operation: src/middleware.ts redirects `/` to the
// visitor's language first. Kept as the fallback if the middleware is ever
// bypassed, pointing at Novixa's primary language.
export default function RootHomePage() {
  redirect('/ar');
}
