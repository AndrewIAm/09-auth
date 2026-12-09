import { dehydrate, HydrationBoundary, QueryClient } from '@tanstack/react-query';
import { fetchNotes } from '@/lib/api/serverApi';
import NotesClient from './Notes.client';
import type { NoteTag } from '@/types/note';
import type { Metadata } from 'next';

export const dynamic = 'force-dynamic';

type Props = {
  params: Promise<{ slug: string[] }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const filter = slug[0] || 'all';

  const title = filter === 'all' ? 'All notes | NoteHub' : `${filter} notes | NoteHub`;

  const description =
    filter === 'all' ? 'Browse all notes in NoteHub' : `Browse ${filter} notes in NoteHub`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `https://08-zustand-bice-phi-89.vercel.app/notes/filter/${filter}`,
      images: [
        {
          url: 'https://ac.goit.global/fullstack/react/notehub-og-meta.jpg',
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
  };
}

const Notes = async ({ params }: Props) => {
  const { slug } = await params;
  const queryClient = new QueryClient();

  const tag = ['Todo', 'Work', 'Personal', 'Meeting', 'Shopping'].includes(slug[0])
    ? (slug[0] as NoteTag)
    : undefined;

  await queryClient.prefetchQuery({
    queryKey: ['notes', 1, '', tag],
    queryFn: () => fetchNotes({ page: 1, perPage: 12, search: '', tag }),
    staleTime: 30_000,
  });

  return (
    <main>
      <HydrationBoundary state={dehydrate(queryClient)}>
        <NotesClient tag={tag} />
      </HydrationBoundary>
    </main>
  );
};

export default Notes;
