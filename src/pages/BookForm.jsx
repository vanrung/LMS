import React, { useContext, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import useTheme from '../hooks/useTheme';
import { doc, getDoc, serverTimestamp } from 'firebase/firestore';
import { db, storage } from '../firebase';
import useFirestore from '../hooks/useFirestore';
import { AuthContext } from '../contexts/AuthContext';
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import { Plus } from 'lucide-react';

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

function FieldLabel({ children, isDark }) {
  return (
    <label
      className='block text-[11px] font-semibold tracking-widest uppercase mb-2'
      style={{
        color: isDark ? 'var(--ink-soft, #8A8A92)' : 'var(--ink-soft, #8A8A8E)',
        fontFamily: "'Inter', sans-serif",
      }}>
      {children}
    </label>
  );
}

export default function Create() {
  let { id } = useParams();

  let [title, setTitle] = useState('');
  let [description, setDescription] = useState('');
  let [newCategory, setNewCategory] = useState('');
  let [categories, setCategories] = useState([]);
  let [isEdit, setIsEdit] = useState(false);
  let [file, setFile] = useState(null);
  let [preview, setPreview] = useState('');

  let { updateDocument, addCollection } = useFirestore();
  let { user } = useContext(AuthContext);

  useEffect(() => {
    if (id) {
      setIsEdit(true);
      let ref = doc(db, 'books', id);
      getDoc(ref).then((doc) => {
        if (doc.exists()) {
          let { title, description, categories } = doc.data();
          setTitle(title);
          setDescription(description);
          setCategories(categories);
        }
      });
    } else {
      setIsEdit(false);
      setTitle('');
      setDescription('');
      setCategories([]);
    }
  }, []);

  let navigate = useNavigate();

  let addCategory = () => {
    if (newCategory && categories.includes(newCategory)) {
      setNewCategory('');
      return;
    }
    setCategories((prev) => [newCategory, ...prev]);
    setNewCategory('');
  };

  let handlePhotoChange = (e) => {
    setFile(e.target.files[0]);
  };

  let handlePreviewImage = (file) => {
    let reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      setPreview(reader.result);
    };
  };

  useEffect(() => {
    if (file) handlePreviewImage(file);
  }, [file]);

  let uploadToFirebase = async (file) => {
    let uniqueFileName = Date.now().toString() + '_' + file.name;
    let path = '/covers/' + user.uid + '/' + uniqueFileName;
    let storageRef = ref(storage, path);
    await uploadBytes(storageRef, file);
    return await getDownloadURL(storageRef);
  };

  let submitForm = async (e) => {
    e.preventDefault();
    let url = await uploadToFirebase(file);
    let data = { title, description, categories, uid: user.uid, cover: url };
    if (isEdit) {
      await updateDocument('books', id, data);
    } else {
      await addCollection('books', data);
    }
    navigate('/');
  };

  let { isDark } = useTheme();

  const cssVars = isDark
    ? {
        '--bg': '#121214',
        '--surface': '#1A1A1D',
        '--ink': '#F4F4F5',
        '--ink-soft': '#8A8A92',
        '--border': '#2A2A2E',
        '--accent': '#3B5BDB',
      }
    : {
        '--bg': '#FAFAFA',
        '--surface': '#FFFFFF',
        '--ink': '#18181B',
        '--ink-soft': '#8A8A8E',
        '--border': '#E5E5E7',
        '--accent': '#3B5BDB',
      };

  const inputStyle = {
    background: 'var(--surface)',
    color: 'var(--ink)',
    fontFamily: "'Inter', sans-serif",
    fontSize: '13px',
  };

  return (
    <div
      className='min-h-screen py-10 px-4'
      style={{
        ...cssVars,
        background: 'var(--bg)',
        fontFamily: "'Inter', sans-serif",
      }}>
      <form className='w-full max-w-lg mx-auto space-y-6' onSubmit={submitForm}>
        {/* Page eyebrow */}
        <div className='flex items-center gap-3 mb-2'>
          <div
            className='flex-1 h-[1px]'
            style={{ background: 'var(--border)' }}
          />
          <p
            className='text-[11px] font-semibold tracking-widest uppercase m-0'
            style={{ color: 'var(--accent)' }}>
            {isEdit ? 'Edit Book' : 'New Book'}
          </p>
          <div
            className='flex-1 h-[1px]'
            style={{ background: 'var(--border)' }}
          />
        </div>

        {/* Title */}
        <div>
          <FieldLabel isDark={isDark}>Book Title</FieldLabel>
          <GradientBorder className='w-full block'>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              type='text'
              placeholder='Book Title'
              className='w-full px-4 py-3 outline-none bg-transparent text-[13px]'
              style={inputStyle}
            />
          </GradientBorder>
        </div>

        {/* Description */}
        <div>
          <FieldLabel isDark={isDark}>Book Description</FieldLabel>
          <GradientBorder className='w-full block'>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder='Book Description'
              rows='4'
              className='w-full px-4 py-3 outline-none bg-transparent text-[13px] leading-relaxed resize-none'
              style={inputStyle}
            />
          </GradientBorder>
          <p
            className='text-[12px] mt-1.5'
            style={{ color: 'var(--ink-soft)' }}>
            Make it as long and as crazy as you'd like
          </p>
        </div>

        {/* Categories */}
        <div>
          <FieldLabel isDark={isDark}>Categories</FieldLabel>
          <div className='flex items-center gap-2'>
            <GradientBorder className='flex-1 block'>
              <input
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                type='text'
                placeholder='Add a category'
                className='w-full px-4 py-3 outline-none bg-transparent text-[13px]'
                style={inputStyle}
              />
            </GradientBorder>
            <GradientBorder circle>
              <button
                type='button'
                onClick={addCategory}
                className='w-10 h-10 flex items-center justify-center border-none cursor-pointer transition-colors duration-150'
                style={{
                  background: 'var(--surface)',
                  color: 'var(--accent)',
                }}>
                <Plus size={18} strokeWidth={2} />
              </button>
            </GradientBorder>
          </div>

          {/* Category tags */}
          {categories.length > 0 && (
            <div className='flex flex-wrap gap-2 mt-3'>
              {categories.map((c) => (
                <div
                  key={c}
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
                    {c}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Cover image */}
        <div>
          <FieldLabel isDark={isDark}>Book Cover</FieldLabel>
          <GradientBorder className='w-full block'>
            <div className='px-4 py-3'>
              <input
                type='file'
                onChange={handlePhotoChange}
                className='text-[13px] w-full'
                style={{
                  color: 'var(--ink-soft)',
                  fontFamily: "'Inter', sans-serif",
                }}
              />
            </div>
          </GradientBorder>
          {!!preview && (
            <img
              src={preview}
              alt=''
              className='mt-4 rounded-xl w-[50%] object-cover max-h-64'
            />
          )}
        </div>

        {/* Submit */}
        <GradientBorder pill className='w-full block'>
          <button
            type='submit'
            className='w-full flex items-center justify-center gap-2 border-none py-3 text-[13px] font-medium cursor-pointer transition-colors duration-150'
            style={{
              background: 'transparent',
              color: 'var(--ink)',
              fontFamily: "'Inter', sans-serif",
            }}>
            <Plus size={16} strokeWidth={2} />
            {isEdit ? 'Update' : 'Create'} Book
          </button>
        </GradientBorder>
      </form>
    </div>
  );
}
