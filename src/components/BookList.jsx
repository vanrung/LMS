import React, { useContext } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import useTheme from '../hooks/useTheme';
import deleteIcon from '../assets/delete.svg';
import editIcon from '../assets/edit.svg';
import editIconWhite from '../assets/editIconWhite.svg';
import useFirestore from '../hooks/useFirestore';
import { AuthContext } from '../contexts/AuthContext';

export default function BookList() {
  let location = useLocation();
  let navigate = useNavigate();
  let params = new URLSearchParams(location.search);
  let search = params.get('search');

  let { getCollection, deleteDocument } = useFirestore();

  let { user } = useContext(AuthContext);
  let {
    error,
    data: books,
    loading,
  } = getCollection('books', ['uid', '==', user.uid], {
    field: 'title',
    value: search,
  });

  let deleteBook = async (e, id) => {
    e.preventDefault();
    await deleteDocument('books', id);
  };

  if (error) {
    return <p className='text-center text-red-500 mt-8'>{error}</p>;
  }

  let { isDark } = useTheme();

  return (
    <div className='w-full max-w-6xl mx-auto px-4 md:px-6 py-6'>
      {/* Loading skeletons */}
      {loading && (
        <div className='grid grid-cols-2 md:grid-cols-4 gap-5 my-4'>
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className='rounded-[14px] p-[1.5px] bg-linear-to-br from-indigo-500/40 via-purple-500/40 to-cyan-400/40 animate-pulse'>
              <div
                className={`rounded-xl p-4 min-h-50 ${isDark ? 'bg-[#1A1A1D]' : 'bg-white'}`}>
                <div
                  className={`rounded-lg h-28 w-full mb-3 ${isDark ? 'bg-zinc-700' : 'bg-zinc-100'}`}
                />
                <div
                  className={`rounded h-3 w-2/3 mb-2 ${isDark ? 'bg-zinc-700' : 'bg-zinc-100'}`}
                />
                <div
                  className={`rounded h-3 w-1/2 ${isDark ? 'bg-zinc-700' : 'bg-zinc-100'}`}
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Book grid */}
      {!!books && (
        <div className='grid grid-cols-2 md:grid-cols-4 gap-5 my-4'>
          {books.map((b) => (
            <Link
              to={`/books/${b.id}`}
              key={b.id}
              className='no-underline h-full'>
              {/* Gradient border card */}
              <div
                className={`
                rounded-[14px] p-[1.5px] h-full
                bg-linear-to-br from-indigo-500/40 via-purple-500/40 to-cyan-400/40
                hover:from-indigo-500 hover:via-purple-500 hover:to-cyan-400
                transition-all duration-300
              `}>
                <div
                  className={`rounded-xl p-4 h-full flex flex-col ${isDark ? 'bg-[#1A1A1D] text-zinc-100' : 'bg-white text-zinc-900'}`}>
                  {/* Cover image */}
                  <div
                    className={`rounded-xl overflow-hidden flex items-center justify-center min-h-30 mb-3 ${isDark ? 'bg-zinc-800' : 'bg-zinc-50'}`}>
                    {b.cover ? (
                      <img
                        src={b.cover}
                        alt={b.title}
                        className='w-[80%] object-cover'
                      />
                    ) : (
                      <span className='text-4xl'>📖</span>
                    )}
                  </div>

                  {/* Accent bar */}
                  <div className='w-8 h-1 rounded-full bg-linear-to-r from-indigo-500 to-purple-500 mb-2' />

                  {/* Title */}
                  <h3 className='font-semibold text-[15px] mb-1 leading-snug'>
                    {b.title}
                  </h3>

                  {/* Description */}
                  <p className='text-[13px] leading-relaxed mb-3 grow text-zinc-400'>
                    {b.description}
                  </p>

                  {/* Footer: categories + actions */}
                  <div className='flex items-center justify-between flex-wrap gap-2 mt-auto'>
                    {/* Category pills */}
                    <div className='flex flex-wrap gap-1.5'>
                      {b.categories.map((c) => (
                        <div
                          key={c}
                          className='rounded-full p-[1.5px] bg-linear-to-r from-indigo-500 to-purple-500'>
                          <span
                            className={`block rounded-full px-2 py-0.5 text-[11px] font-medium text-purple-500 whitespace-nowrap ${isDark ? 'bg-[#1A1A1D]' : 'bg-white'}`}>
                            {c}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Edit / Delete */}
                    <div className='flex gap-1.5'>
                      <div className='rounded-lg p-[1.5px] bg-linear-to-br from-indigo-500/40 to-purple-500/40 hover:from-indigo-500 hover:to-purple-500 transition-all duration-300'>
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            navigate(`/edit/${b.id}`);
                          }}
                          className={`flex items-center justify-center w-7 h-7 rounded-[7px] border-none cursor-pointer ${isDark ? 'bg-[#1A1A1D]' : 'bg-white'}`}>
                          <img
                            src={isDark ? editIconWhite : editIcon}
                            alt='edit'
                            className='w-4 h-4'
                          />
                        </button>
                      </div>

                      <div className='rounded-lg p-[1.5px] bg-linear-to-br from-red-400/40 to-rose-400/40 hover:from-red-400 hover:to-rose-400 transition-all duration-300'>
                        <button
                          onClick={(e) => deleteBook(e, b.id)}
                          className={`flex items-center justify-center w-7 h-7 rounded-[7px] border-none cursor-pointer ${isDark ? 'bg-[#1A1A1D]' : 'bg-white'}`}>
                          <img
                            src={deleteIcon}
                            alt='delete'
                            className='w-4 h-4'
                          />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* Empty state */}
      {books && !books.length && (
        <div className='flex flex-col items-center justify-center mt-16 text-center'>
          <span className='text-5xl mb-4'>📭</span>
          <p className='text-base font-semibold bg-linear-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent'>
            No Search Results Found
          </p>
          <p className='text-sm text-zinc-400 mt-1'>
            Try searching with a different keyword.
          </p>
        </div>
      )}
    </div>
  );
}
