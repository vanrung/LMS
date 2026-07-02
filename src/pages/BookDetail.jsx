import { useParams } from 'react-router-dom';
import useTheme from '../hooks/useTheme';
import useFirestore from '../hooks/useFirestore';
import NoteForm from '../components/NoteForm';
import NoteList from '../components/NoteList';
import GradientBorder from '../components/GradientBorder';

export default function BookDetail() {
  let { id } = useParams();
  let { getDocument } = useFirestore();
  let { error, loading, data: book } = getDocument('books', id);
  let { isDark, cssVars } = useTheme();

  return (
    <div
      className='mt-15'
      style={{
        ...cssVars,
        fontFamily: "'Inter', sans-serif",
        color: 'var(--ink)',
      }}>
      {error && <p className='text-[13px] text-red-500 my-3'>{error}</p>}
      {loading && (
        <p className='text-[13px] my-3' style={{ color: 'var(--ink-soft)' }}>
          loading ....
        </p>
      )}

      {book && (
        <>
          {/* Book detail card */}
          <GradientBorder className='w-full block'>
            <div className='p-8 grid grid-cols-2 gap-8'>
              {/* Cover */}
              <div className={GradientBorder}>
                <img src={book.cover} alt='' className='w-1/2 rounded-xl' />
              </div>

              {/* Info */}
              <div className='flex flex-col items-start gap-3'>
                <h1
                  className='text-3xl font-semibold m-0 text-left'
                  style={{
                    fontFamily: "'Source Serif 4', serif",
                    color: 'var(--ink)',
                  }}>
                  {book.title}
                </h1>

                {/* Category tags */}
                <div className='flex flex-wrap items-start gap-2'>
                  {book.categories.map((category) => (
                    <div
                      key={category}
                      className='rounded-full p-[1px]'
                      style={{
                        background:
                          'linear-gradient(135deg,rgba(59,91,219,.35) 0%,rgba(139,92,246,.35) 50%,rgba(6,182,212,.35) 100%)',
                      }}>
                      <span
                        className='flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-medium'
                        style={{
                          background: 'var(--surface)',
                          color: 'var(--ink-soft)',
                        }}>
                        <span
                          className='w-[7px] h-[7px] rounded-full flex-shrink-0'
                          style={{ background: 'var(--accent)' }}
                        />
                        {category}
                      </span>
                    </div>
                  ))}
                </div>

                <p
                  className='text-[14px] leading-relaxed'
                  style={{ color: 'var(--ink-soft)' }}>
                  {book.description}
                </p>
              </div>
            </div>
          </GradientBorder>

          {/* Notes section */}
          <div className='mt-8'>
            {/* Section heading */}
            <div className='flex items-center gap-3 my-5'>
              <div
                className='flex-1 h-[1px]'
                style={{ background: 'var(--border)' }}
              />
              <p
                className='text-[12px] font-medium tracking-[0.14em] uppercase m-0'
                style={{
                  color: 'var(--accent)',
                  fontFamily: "'Inter', sans-serif",
                }}>
                My Notes
              </p>
              <div
                className='flex-1 h-[1px]'
                style={{ background: 'var(--border)' }}
              />
            </div>

            <NoteForm />
            <NoteList />
          </div>
        </>
      )}
    </div>
  );
}
