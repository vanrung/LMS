import React from 'react';
import { useState } from 'react';
import { auth } from '../firebase/index.js';
import { createUserWithEmailAndPassword } from 'firebase/auth';

export default function useSignup() {
  const [error, setError] = React.useState(null);
  const [loading, setLoading] = React.useState(false);

  const signUp = async (email, password) => {
    try {
      setLoading(true);
      let res = await createUserWithEmailAndPassword(auth, email, password);
      setError('');
      setLoading(false);
      return res.user;
    } catch (err) {
      setLoading(false);
      setError(err.message);
    }
  };
  return { error, loading, signUp };
}
