import React, { useState } from 'react';
import useFirestore from '../hooks/useFirestore';
import { useParams } from 'react-router-dom';
import moment from 'moment';
import deleteIcon from '../assets/delete.svg';
import editIcon from '../assets/edit.svg';
import NoteForm from '../components/NoteForm';

function GradientBorder({
  children,
  pill = false,
  circle = false,
  className = '',
}) {
  const radius = circle
    ? 'rounded-full'
    : pill
      ? 'rounded-full'
      : 'rounded-[14px]';
  const innerRadius = circle
    ? 'rounded-full'
    : pill
      ? 'rounded-full'
      : 'rounded-[12.5px]';
  const padding = circle ? 'p-[2px]' : 'p-[1.5px]';

  return (
    <div
      className={`${radius} ${padding} ${className} transition-all duration-200`}
      style={{
        background:
          'linear-gradient(135deg,rgba(59,91,219,.35) 0%,rgba(139,92,246,.35) 50%,rgba(6,182,212,.35) 100%)',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background =
          'linear-gradient(135deg,#3B5BDB 0%,#8B5CF6 50%,#06B6D4 100%)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background =
          'linear-gradient(135deg,rgba(59,91,219,.35) 0%,rgba(139,92,246,.35) 50%,rgba(6,182,212,.35) 100%)';
      }}>
      <div
        className={`${innerRadius} h-full`}
        style={{ background: 'var(--surface, #fff)' }}>
        {children}
      </div>
    </div>
  );
}

export default function NoteList() {
  let { id } = useParams();
  let { getCollection, deleteDocument } = useFirestore();
  let {
    error,
    data: notes,
    loading,
  } = getCollection('notes', ['bookUid', '==', id]);
  let [editNote, setEditnote] = useState(null);

  let deleteNote = async (id) => {
    await deleteDocument('notes', id);
  };

  return (
    !!notes.length &&
    notes.map((note) => (
      <GradientBorder key={note.id} className='w-full block my-3'>
        <div className='p-4' style={{ fontFamily: "'Inter', sans-serif" }}>
          {/* Note header */}
          <div className='flex items-start justify-between gap-3'>
            {/* Author info */}
            <div className='flex items-center gap-3'>
              <GradientBorder circle>
                <img
                  src='https://cdn-icons-png.flaticon.com/512/3135/3135715.png'
                  alt='profile'
                  className='size-8 rounded-full block object-cover'
                />
              </GradientBorder>
              <div>
                <h3
                  className='text-[13px] font-semibold m-0'
                  style={{ color: 'var(--ink, #18181B)' }}>
                  {/* {userName} */}
                </h3>
                <div
                  className='text-[12px] mt-0.5'
                  style={{ color: 'var(--ink-soft, #8A8A8E)' }}>
                  {moment(note?.date?.seconds * 1000).fromNow()}
                </div>
              </div>
            </div>

            {/* Edit / Delete actions */}
            <div className='flex items-center gap-2'>
              <button
                type='button'
                onClick={() => setEditnote(note)}
                className='w-7 h-7 flex items-center justify-center rounded-md border-none cursor-pointer transition-colors duration-150'
                style={{ background: 'transparent' }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'var(--bg, #FAFAFA)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent';
                }}>
                <img src={editIcon} alt='edit' className='size-4' />
              </button>
              <button
                type='button'
                onClick={() => deleteNote(note.id)}
                className='w-7 h-7 flex items-center justify-center rounded-md border-none cursor-pointer transition-colors duration-150'
                style={{ background: 'transparent' }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'var(--bg, #FAFAFA)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent';
                }}>
                <img src={deleteIcon} alt='delete' className='size-4' />
              </button>
            </div>
          </div>

          {/* Note body / edit form */}
          <div className='mt-3'>
            {editNote?.id !== note.id && (
              <p
                className='text-[13px] leading-relaxed m-0'
                style={{ color: 'var(--ink, #18181B)' }}>
                {note.body}
              </p>
            )}
            {editNote?.id === note.id && (
              <NoteForm
                type='update'
                setEditnote={setEditnote}
                editNote={editNote}
              />
            )}
          </div>
        </div>
      </GradientBorder>
    ))
  );
}
