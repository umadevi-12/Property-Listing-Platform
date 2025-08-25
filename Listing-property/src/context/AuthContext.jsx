import { createContext, useContext, useState, useEffect } from 'react';
import { 
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
  sendPasswordResetEmail
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, db } from '../firebase/config';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authLoading, setAuthLoading] = useState(false);
  const [error, setError] = useState('');

  // Listen to Firebase auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setCurrentUser({ uid: user.uid, email: user.email, name: user.displayName || '' });

        // Fetch extra user data from Firestore
        getDoc(doc(db, 'users', user.uid))
          .then(userDoc => {
            if (userDoc.exists()) {
              setCurrentUser(prev => ({ ...prev, ...userDoc.data() }));
            }
          })
          .catch(err => console.warn('Firestore read failed:', err));
      } else {
        setCurrentUser(null);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const clearError = () => setError('');

  const signup = async (email, password, userData = {}) => {
    try {
      setError('');
      setAuthLoading(true);
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      if (userData.name) {
        updateProfile(user, { displayName: userData.name }).catch(err => console.warn('Profile update failed:', err));
      }

      const userDocData = { 
        email: user.email,
        name: userData.name || '',
        createdAt: new Date().toISOString(),
        ...userData
      };

      setCurrentUser({ uid: user.uid, email: user.email, ...userDocData });

      setDoc(doc(db, 'users', user.uid), userDocData)
        .catch(err => console.warn('Firestore write failed:', err));

      return { success: true };
    } catch (err) {
      const errorMessage = getAuthErrorMessage(err, 'signup');
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setAuthLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      setError('');
      setAuthLoading(true);
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      setCurrentUser({ uid: user.uid, email: user.email, name: user.displayName || '' });

      getDoc(doc(db, 'users', user.uid))
        .then(userDoc => {
          if (userDoc.exists()) {
            setCurrentUser(prev => ({ ...prev, ...userDoc.data() }));
          }
        })
        .catch(err => console.warn('Firestore read failed:', err));

      return { success: true };
    } catch (err) {
      const errorMessage = getAuthErrorMessage(err, 'login');
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setAuthLoading(false);
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
      setCurrentUser(null);
      setError('');
    } catch {
      setError('Failed to sign out. Please try again.');
    }
  };

  const resetPassword = async (email) => {
    try {
      setError('');
      setAuthLoading(true);
      await sendPasswordResetEmail(auth, email);
      return { success: true };
    } catch (err) {
      const errorMessage = getAuthErrorMessage(err, 'resetPassword');
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setAuthLoading(false);
    }
  };

  const value = {
    currentUser,
    loading,         // used to block rendering until auth state is known
    authLoading,
    error,
    signup,
    login,
    logout,
    clearError,
    resetPassword,
    isAuthenticated: !!currentUser
  };

  return <AuthContext.Provider value={value}>{!loading && children}</AuthContext.Provider>;
};

function getAuthErrorMessage(error, context) {
  const errorMessages = {
    'auth/email-already-in-use': 'This email is already registered.',
    'auth/user-not-found': 'No account found with this email.',
    'auth/wrong-password': 'Invalid password.',
    'auth/invalid-email': 'Invalid email address.',
    'auth/weak-password': 'Password should be at least 6 characters.',
    'auth/network-request-failed': 'Network error. Please check your connection.',
    'auth/too-many-requests': 'Too many attempts. Please try again later.',
    'auth/user-disabled': 'This account has been disabled.',
    'auth/operation-not-allowed': 'Email/password authentication is not enabled.',
  };
  return errorMessages[error.code] || error.message || `${context === 'signup' ? 'Signup' : context === 'resetPassword' ? 'Password reset' : 'Login'} failed. Please try again.`;
}
