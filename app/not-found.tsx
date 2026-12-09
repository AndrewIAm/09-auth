import NotFoundRedirect from '@/components/NotFoundRedirect/NotFoundRedirect';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '404 - Page not found | NoteHub',
  description: 'Sorry, the page you are looking for does not exist.',
  openGraph: {
    title: '404 - Page not found | NoteHub',
    description: 'Sorry, the page you are looking for does not exist.',
    url: 'https://08-zustand-bice-phi-89.vercel.app/404',
    images: [
      {
        url: 'https://ac.goit.global/fullstack/react/notehub-og-meta.jpg',
        width: 1200,
        height: 630,
        alt: '404 - Page not found',
      },
    ],
  },
};

const NotFound = () => {
  return (
    <div>
      <NotFoundRedirect />
    </div>
  );
};

export default NotFound;
