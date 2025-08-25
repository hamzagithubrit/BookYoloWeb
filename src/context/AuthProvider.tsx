import React, { createContext, useContext, ReactNode, useState, useEffect, useRef } from 'react';
import { supabase } from '../lib/supabase';
import { User } from '../types';

interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  token: string | null;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<{ success: boolean; error?: string }>;
  updateUserPlan: (plan: 'free' | 'deep-analysis') => Promise<{ success: boolean; error?: string }>;
  incrementScanCount: () => Promise<{ success: boolean; error?: string }>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuthContext = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuthContext must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    token: null,
    isLoading: true,
    isAuthenticated: false
  });

  const initializedRef = useRef(false);
  const authStateRef = useRef(authState);

  // Update ref when state changes
  useEffect(() => {
    authStateRef.current = authState;
  }, [authState]);

  // Initialize auth state from Supabase session
  useEffect(() => {
    if (initializedRef.current) return;
    initializedRef.current = true;

    const initializeAuth = async () => {
      try {
        // Get current session
        const { data: { session } } = await supabase.auth.getSession();
        
        if (session?.user) {
          // Fetch user profile from database
          const { data: userData, error: userError } = await supabase
            .from('users')
            .select('*')
            .eq('id', session.user.id)
            .single();
          
          if (userError) {
            console.error('Error fetching user profile:', userError);
            // Create fallback user object from session
            const fallbackUser: User = {
              id: session.user.id,
              email: session.user.email || '',
              plan: 'free',
              scan_count: 0,
              scan_limit: 100,
              created_at: new Date().toISOString(),
              updated_at: new Date().toISOString()
            };
            
            setAuthState({
              user: fallbackUser,
              token: session.access_token,
              isLoading: false,
              isAuthenticated: true
            });
          } else {
            setAuthState({
              user: userData,
              token: session.access_token,
              isLoading: false,
              isAuthenticated: true
            });
          }
        } else {
          setAuthState({
            user: null,
            token: null,
            isLoading: false,
            isAuthenticated: false
          });
        }
      } catch (error) {
        console.error('Auth initialization error:', error);
        setAuthState({
          user: null,
          token: null,
          isLoading: false,
          isAuthenticated: false
        });
      }
    };

    initializeAuth();

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        // Only update if the state is different from current
        const currentState = authStateRef.current;
        
        if (event === 'SIGNED_IN' && session?.user) {
          // Fetch user profile from database
          const { data: userData, error: userError } = await supabase
            .from('users')
            .select('*')
            .eq('id', session.user.id)
            .single();
          
          if (userError) {
            console.error('Error fetching user profile:', userError);
            // Create fallback user object from session
            const fallbackUser: User = {
              id: session.user.id,
              email: session.user.email || '',
              plan: 'free',
              scan_count: 0,
              scan_limit: 100,
              created_at: new Date().toISOString(),
              updated_at: new Date().toISOString()
            };
            
            // Only update if not already authenticated
            if (!currentState.isAuthenticated) {
              setAuthState({
                user: fallbackUser,
                token: session.access_token,
                isLoading: false,
                isAuthenticated: true
              });
            }
          } else {
            setAuthState({
              user: userData,
              token: session.access_token,
              isLoading: false,
              isAuthenticated: true
            });
          }
        } else if (event === 'SIGNED_OUT') {
          setAuthState({
            user: null,
            token: null,
            isLoading: false,
            isAuthenticated: false
          });
        } else if (event === 'TOKEN_REFRESHED' && session?.user) {
          // Update token but keep existing user data
          setAuthState(prev => ({
            ...prev,
            token: session.access_token,
            isLoading: false
          }));
        }
      }
    );

    return () => {
      subscription.unsubscribe();
    };
  }, []); // Empty dependency array

  const login = async (email: string, password: string) => {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      });

      if (error) {
        console.error('Login error:', error);
        throw error;
      }

      // Fetch user profile after successful login
      if (data.user) {
        const { data: userData, error: userError } = await supabase
          .from('users')
          .select('*')
          .eq('id', data.user.id)
          .single();
        
        if (userError) {
          console.error('Error fetching user profile:', userError);
          throw userError;
        }
        
        // Update auth state with user data
        setAuthState({
          user: userData,
          token: data.session?.access_token || null,
          isLoading: false,
          isAuthenticated: true
        });
      }
      
      return { success: true };
    } catch (error) {
      console.error('Login failed:', error);
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Login failed' 
      };
    }
  };

  const register = async (email: string, password: string) => {
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback`,
          data: {
            email: email
          }
        }
      });

      if (error) {
        console.error('Registration error:', error);
        throw error;
      }

      if (data.user) {
        // Create user profile in database
        const { error: insertError } = await supabase
          .from('users')
          .insert([
            {
              id: data.user.id,
              email: data.user.email,
              plan: 'free',
              scan_count: 0,
              scan_limit: 100
            }
          ]);

        if (insertError) {
          console.error('Error creating user profile:', insertError);
          throw insertError;
        }
      }

      return { success: true };
    } catch (error) {
      console.error('Registration error:', error);
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Registration failed' 
      };
    }
  };

  const logout = async () => {
    try {
      const { error } = await supabase.auth.signOut();
      
      if (error) {
        console.error('Logout error:', error);
        throw error;
      }
      
      // Manually clear the auth state immediately
      setAuthState({
        user: null,
        token: null,
        isLoading: false,
        isAuthenticated: false
      });
      
      return { success: true };
    } catch (error) {
      console.error('Logout failed:', error);
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Logout failed' 
      };
    }
  };

  const updateUserPlan = async (plan: 'free' | 'deep-analysis') => {
    try {
      const { error } = await supabase
        .from('users')
        .update({ plan })
        .eq('id', authState.user?.id);

      if (error) throw error;

      // Update local state
      setAuthState(prev => ({
        ...prev,
        user: prev.user ? { ...prev.user, plan } : null
      }));

      return { success: true };
    } catch (error) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Plan update failed' 
      };
    }
  };

  const incrementScanCount = async () => {
    if (!authState.user) return { success: false, error: 'User not authenticated' };

    try {
      const { error } = await supabase
        .from('users')
        .update({ scan_count: authState.user.scan_count + 1 })
        .eq('id', authState.user.id);

      if (error) throw error;

      // Update local state
      setAuthState(prev => ({
        ...prev,
        user: prev.user ? { ...prev.user, scan_count: prev.user.scan_count + 1 } : null
      }));

      return { success: true };
    } catch (error) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Scan count update failed' 
      };
    }
  };

  const contextValue: AuthContextType = {
    user: authState.user,
    isAuthenticated: authState.isAuthenticated,
    isLoading: authState.isLoading,
    token: authState.token,
    login,
    register,
    logout,
    updateUserPlan,
    incrementScanCount
  };

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
};