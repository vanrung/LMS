import React, { useContext, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import useTheme from '../hooks/useTheme';
import { doc, getDoc } from 'firebase/firestore';
import { db, storage } from '../firebase';
import useFirestore from '../hooks/useFirestore';
import { AuthContext } from '../contexts/AuthContext';
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import { Plus, X } from 'lucide-react';
import GradientBorder from '../components/GradientBorder';

export default function Create() {
  let { id } = useParams();
  let [title, setTitle] = useState('');
  let [description, setDescription] = useState('');
  let [newCategory, setNewCategory] = useState('');
  let [categories, setCategories] = useState([]);
  let [isEdit, setIsEdit] = useState(false);
  let [file, setFile] = useState(null);
  let [preview, setPreview] = useState('');
  let [existingCover, setExistingCover] = useState('');

  let { updateDocument, addCollection } = useFirestore();
  let { user } = useContext(AuthContext);
  let navigate = useNavigate();

  useEffect(() => {
    if (id) {
      setIsEdit(true);
      let ref = doc(db, 'books', id);
      getDoc(ref).then((doc) => {
        if (doc.exists()) {
          let { title, description, categories, cover } = doc.data();
          setTitle(title);
          setDescription(description);
          setCategories(categories || []);
          setExistingCover(cover || '');
          setPreview(cover || '');
        }
      });
    } else {
      setIsEdit(false);
      setTitle('');
      setDescription('');
      setCategories([]);
    }
  }, [id]);

  let addCategory = () => {
    if (newCategory && categories.includes(newCategory)) {
      setNewCategory('');
      return;
    }
    if (newCategory.trim()) {
      setCategories((prev) => [newCategory.trim(), ...prev]);
    }
    setNewCategory('');
  };

  let removeCategory = (categoryToRemove) => {
    setCategories((prev) => prev.filter((c) => c !== categoryToRemove));
  };

  let handlePhotoChange = (e) => {
    setFile(e.target.files[0]);
  };

  let handlePreviewImage = (file) => {
    if (file.type === 'application/pdf') {
      setPreview('');
      return;
    }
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

    let coverUrl = existingCover;
    if (file) {
      coverUrl = await uploadToFirebase(file);
    }

    let data = {
      title,
      description,
      categories,
      uid: user.uid,
      cover: coverUrl,
    };

    if (isEdit) {
      await updateDocument('books', id, data);
    } else {
      await addCollection('books', data);
    }
    navigate('/');
  };

  const inputStyle = {
    background: 'var(--surface)',
    color: 'var(--ink)',
    fontFamily: "'Inter', sans-serif",
    fontSize: '13px',
  };

  return (
    <div
      className='min-h-screen py-10 px-4 transition-colors duration-200'
      style={{
        background: 'var(--bg)',
        fontFamily: "'Inter', sans-serif",
      }}>
      {/* Container Card with subtle border and dynamic dark/light surface background */}
      <div
        className='w-full max-w-lg mx-auto p-6 rounded-2xl border transition-colors duration-200'
        style={{
          background: 'var(--surface)',
          borderColor: 'var(--border)',
        }}>
        <form className='space-y-6' onSubmit={submitForm}>
          {/* Page Header Header */}
          <div className='flex items-center gap-3 mb-2'>
            <div
              className='flex-1 h-[1px]'
              style={{ background: 'var(--border)' }}
            />
            <p
              className='text-[12px] font-semibold tracking-widest uppercase m-0'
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
            <label
              className='block text-[13px] font-medium mb-1.5'
              style={{ color: 'var(--ink)' }}>
              Book Title
            </label>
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
            <label
              className='block text-[13px] font-medium mb-1.5'
              style={{ color: 'var(--ink)' }}>
              Book Description
            </label>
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
              className='text-[11px] mt-1.5'
              style={{ color: 'var(--ink-soft)' }}>
              Make it as long and as crazy as you'd like
            </p>
          </div>

          {/* Categories */}
          <div>
            <label
              className='block text-[13px] font-medium mb-1.5'
              style={{ color: 'var(--ink)' }}>
              Categories
            </label>
            <div className='flex items-center gap-2'>
              <GradientBorder className='flex-1 block'>
                <input
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  onKeyDown={(e) =>
                    e.key === 'Enter' && (e.preventDefault(), addCategory())
                  }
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
                  className='w-8 h-8 flex items-center justify-center border-none cursor-pointer'
                  style={{
                    background: 'var(--surface)',
                    color: 'var(--accent)',
                  }}>
                  <Plus size={18} strokeWidth={2.5} />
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
                      className='flex items-center gap-1.5 rounded-full pl-3 pr-2 py-1 text-[12px] font-medium'
                      style={{
                        background: 'var(--surface)',
                        color: 'var(--ink-soft)',
                      }}>
                      <span
                        className='w-[7px] h-[7px] rounded-full flex-shrink-0'
                        style={{ background: 'var(--accent)' }}
                      />
                      {c}
                      <button
                        type='button'
                        onClick={() => removeCategory(c)}
                        style={{
                          background: 'transparent',
                          border: 'none',
                          color: 'var(--ink-soft)',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          marginLeft: '4px',
                          padding: '2px',
                        }}>
                        <X size={12} strokeWidth={2.5} />
                      </button>
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Cover image */}
          <div>
            <label
              className='block text-[13px] font-medium mb-1.5'
              style={{ color: 'var(--ink)' }}>
              Book Cover
            </label>
            <GradientBorder className='w-full block'>
              <div className='px-4 py-3'>
                <input
                  type='file'
                  accept='image/*,application/pdf'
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
              className='w-full flex items-center justify-center gap-2 border-none py-3 text-[13px] font-medium cursor-pointer'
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
    </div>
  );
}
