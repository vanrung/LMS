import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import useFirestore from '../hooks/useFirestore';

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

export default function NoteForm({ type = 'create', setEditnote, editNote }) {
  let { id } = useParams();
  let [body, setBody] = useState('');

  let { addCollection, updateDocument } = useFirestore();

  useEffect(() => {
    if (type === 'update') {
      setBody(editNote.body);
    }
  }, [type]);

  let submit = async (e) => {
    e.preventDefault();
    if (type === 'create') {
      let data = { body, bookUid: id };
      await addCollection('notes', data);
    } else {
      editNote.body = body;
      await updateDocument('notes', editNote.id, editNote, false);
      setEditnote(null);
    }
    setBody('');
  };

  return (
    <form
      onSubmit={submit}
      className='w-full'
      style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Textarea with gradient border */}
      <GradientBorder className='w-full block'>
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          name=''
          id=''
          cols='30'
          rows=''
          className='w-full p-4 text-[13px] leading-relaxed resize-none outline-none bg-transparent'
          style={{
            color: 'var(--ink, #18181B)',
            fontFamily: "'Inter', sans-serif",
          }}
          placeholder='Write your note...'
        />
      </GradientBorder>

      <div className='flex items-center gap-3 mt-3'>
        {/* Submit button */}
        <GradientBorder pill>
          <button
            type='submit'
            className='flex items-center gap-1.5 border-none px-4 py-2 text-[13px] font-medium cursor-pointer transition-colors duration-150'
            style={{
              background: 'transparent',
              color: 'var(--ink, #18181B)',
              fontFamily: "'Inter', sans-serif",
            }}>
            {type === 'create' ? 'Add' : 'Update'} Note
          </button>
        </GradientBorder>

        {/* Cancel button — only on update */}
        {type === 'update' && (
          <GradientBorder pill>
            <button
              type='button'
              onClick={() => setEditnote(null)}
              className='flex items-center gap-1.5 border-none px-4 py-2 text-[13px] font-medium cursor-pointer transition-colors duration-150'
              style={{
                background: 'transparent',
                color: 'var(--ink-soft, #8A8A8E)',
                fontFamily: "'Inter', sans-serif",
              }}>
              Cancel
            </button>
          </GradientBorder>
        )}
      </div>
    </form>
  );
}
