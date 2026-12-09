import NoteForm from '@/components/NoteForm/NoteForm';
import type { Metadata } from 'next';
import css from '@/components/CreateNote/CreateNote.module.css';

const CreateNote = () => {
  return (
    <main className={css.main}>
      <div className={css.container}>
        <h1 className={css.title}>Create note</h1>
        <NoteForm />
      </div>
    </main>
  );
};

export const metadata: Metadata = {
  title: 'Create note | NoteHub',
  description: 'Create a new note in NoteHub',
  openGraph: {
    title: 'Create note | NoteHub',
    description: 'Create a new note in NoteHub',
    url: 'https://08-zustand-bice-phi-89.vercel.app/notes/action/create',
    images: [
      {
        url: 'https://ac.goit.global/fullstack/react/notehub-og-meta.jpg',
        width: 1200,
        height: 630,
        alt: 'Create note',
      },
    ],
  },
};

export default CreateNote;
