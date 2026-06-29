import React, { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  collection,
  doc,
  getDoc,
  onSnapshot,
  orderBy,
  query,
  limit,
} from 'firebase/firestore';
import { db } from '../firebase';
import { AuthContext } from '../contexts/AuthContext';
import GradientBorder from '../components/GradientBorder';
import useTheme, { inputStyle } from '../hooks/useTheme';
import { BookOpen, Clock, Tag, User } from 'lucide-react';

// ─── Activity item icons ──────────────────────────────────────────────────────
const activityIcon = (type) => {
  switch (type) {
    case 'book_added':    return <BookOpen size={15} />;
    case 'book_updated':  return <Clock size={15} />;
    case 'category_added':return <Tag size={15} />;
    default:              return <User size={15} />;
  }
};

// ─── Relative timestamp ───────────────────────────────────────────────────────
const timeAgo = (date) => {
  if (!date) return '';
  const diff = Math.floor((Date.now() - date.getTime()) / 1000);
  if (diff < 60)   return `${diff}s ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400)return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
};

export default function AdminDashboard() {
  const { user } = useContext(AuthContext);
  const { isDark, cssVars } = useTheme();
  const navigate = useNavigate();

  const [isAdmin, setIsAdmin]       = useState(null); // null = loading
  const [activities, setActivities] = useState([]);
  const [loading, setLoading]       = useState(true);

  // ── 1. Check admin flag on Firestore user doc ──────────────────────────────
  useEffect(() => {
    if (!user) { navigate('/login'); return; }

    const checkAdmin = async () => {
      const snap = await getDoc(doc(db, 'users', user.uid));
      if (snap.exists() && snap.data().isAdmin === true) {
        setIsAdmin(true);
      } else {
        setIsAdmin(false);
      }
    };

    checkAdmin();
  }, [user]);

  // ── 2. Listen to the 30 most-recent books (activity feed) ─────────────────
  useEffect(() => {
    if (!isAdmin) return;

    const q = query(
      collection(db, 'books'),
      orderBy('updatedAt', 'desc'),
      limit(30),
    );

    const unsub = onSnapshot(q, (snap) => {
      const items = snap.docs.map((d) => {
        const data = d.data();
        const isNew =
          data.createdAt &&
          data.updatedAt &&
          data.createdAt.seconds === data.updatedAt.seconds;

        return {
          id:        d.id,
          type:      isNew ? 'book_added' : 'book_updated',
          title:     data.title || 'Untitled',
          user:      data.uid   || 'unknown',
          categories:data.categories || [],
          timestamp: data.updatedAt?.toDate?.() ?? null,
        };
      });
      setActivities(items);
      setLoading(false);
    });

    return () => unsub();
  }, [isAdmin]);

  // ── Shared style helpers ───────────────────────────────────────────────────
  const surface = {
    background: 'var(--surface)',
    border:     '1px solid var(--border)',
    borderRadius: 14,
  };

  // ── States: loading / not admin ────────────────────────────────────────────
  if (isAdmin === null) {
    return (
      <div
        className='min-h-screen flex items-center justify-center'
        style={{ ...cssVars, background: 'var(--bg)' }}>
        <p style={{ color: 'var(--ink-soft)', fontFamily: "'Inter', sans-serif", fontSize: 13 }}>
          Checking permissions…
        </p>
      </div>
    );
  }

  if (isAdmin === false) {
    return (
      <div
        className='min-h-screen flex flex-col items-center justify-center gap-3'
        style={{ ...cssVars, background: 'var(--bg)', fontFamily: "'Inter', sans-serif" }}>
        <p style={{ color: 'var(--ink)', fontSize: 15, fontWeight: 600 }}>
          Access denied
        </p>
        <p style={{ color: 'var(--ink-soft)', fontSize: 13 }}>
          You don't have permission to view this page.
        </p>
        <button
          onClick={() => navigate('/')}
          style={{
            ...inputStyle,
            marginTop: 8,
            padding: '8px 20px',
            border: '1px solid var(--border)',
            borderRadius: 999,
            cursor: 'pointer',
            fontSize: 13,
          }}>
          Go home
        </button>
      </div>
    );
  }

  // ── Main dashboard ─────────────────────────────────────────────────────────
  return (
    <div
      className='min-h-screen py-10 px-4'
      style={{ ...cssVars, background: 'var(--bg)', fontFamily: "'Inter', sans-serif" }}>
      <div className='w-full max-w-2xl mx-auto space-y-6'>

        {/* Header */}
        <div className='flex items-center gap-3'>
          <div className='flex-1 h-[1px]' style={{ background: 'var(--border)' }} />
          <p
            className='text-[11px] font-semibold tracking-widest uppercase'
            style={{ color: 'var(--accent)' }}>
            Admin Dashboard
          </p>
          <div className='flex-1 h-[1px]' style={{ background: 'var(--border)' }} />
        </div>

        {/* Activity feed */}
        <div>
          <p
            className='text-[11px] font-semibold tracking-widest uppercase mb-3'
            style={{ color: 'var(--ink-soft)' }}>
            Recent Activity
          </p>

          <GradientBorder className='w-full block'>
            <div style={{ borderRadius: 12.5, overflow: 'hidden' }}>
              {loading && (
                <div className='px-5 py-8 text-center'>
                  <p style={{ color: 'var(--ink-soft)', fontSize: 13 }}>Loading…</p>
                </div>
              )}

              {!loading && activities.length === 0 && (
                <div className='px-5 py-8 text-center'>
                  <p style={{ color: 'var(--ink-soft)', fontSize: 13 }}>
                    No activity yet. Books will appear here once added.
                  </p>
                </div>
              )}

              {!loading && activities.map((item, i) => (
                <div
                  key={item.id}
                  className='flex items-start gap-3 px-5 py-4 transition-colors duration-150'
                  style={{
                    background: 'var(--surface)',
                    borderBottom:
                      i < activities.length - 1
                        ? '1px solid var(--border)'
                        : 'none',
                    cursor: 'pointer',
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.background = isDark ? '#222226' : '#F4F4F6')
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.background = 'var(--surface)')
                  }
                  onClick={() => navigate(`/books/${item.id}`)}>

                  {/* Icon */}
                  <div
                    className='w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5'
                    style={{
                      background: isDark ? '#1e2340' : '#EEF1FF',
                      color: 'var(--accent)',
                    }}>
                    {activityIcon(item.type)}
                  </div>

                  {/* Content */}
                  <div className='flex-1 min-w-0'>
                    <div className='flex items-center justify-between gap-2'>
                      <p
                        className='text-[13px] font-medium truncate'
                        style={{ color: 'var(--ink)' }}>
                        {item.title}
                      </p>
                      <span
                        className='text-[11px] flex-shrink-0'
                        style={{ color: 'var(--ink-soft)' }}>
                        {timeAgo(item.timestamp)}
                      </span>
                    </div>

                    <p
                      className='text-[12px] mt-0.5'
                      style={{ color: 'var(--ink-soft)' }}>
                      {item.type === 'book_added' ? 'New book added' : 'Book updated'}
                    </p>

                    {item.categories.length > 0 && (
                      <div className='flex flex-wrap gap-1.5 mt-2'>
                        {item.categories.map((c) => (
                          <span
                            key={c}
                            className='text-[11px] px-2 py-0.5 rounded-full'
                            style={{
                              background: isDark ? '#1e2340' : '#EEF1FF',
                              color: 'var(--accent)',
                            }}>
                            {c}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </GradientBorder>
        </div>

      </div>
    </div>
  );
}
