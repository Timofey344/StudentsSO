// ЗАГЛУШКА SUPABASE - для разработки без реального бэкенда

export const supabase = {
  auth: {
    getSession: async () => {
      const session = localStorage.getItem('focusos-session');
      return { 
        data: { session: session ? JSON.parse(session) : null }, 
        error: null 
      };
    },
    
    signInWithPassword: async ({ email, password }) => {
      await new Promise(r => setTimeout(r, 500));
      
      const user = { id: 'user-123', email, user_metadata: { name: email.split('@')[0] } };
      const session = { user, access_token: 'token-123' };
      
      localStorage.setItem('focusos-session', JSON.stringify(session));
      localStorage.setItem('focusos-user', JSON.stringify(user));
      
      return { data: { user, session }, error: null };
    },
    
    signUp: async ({ email, password }) => {
      await new Promise(r => setTimeout(r, 500));
      
      const user = { id: 'user-123', email, user_metadata: { name: email.split('@')[0] } };
      const session = { user, access_token: 'token-123' };
      
      localStorage.setItem('focusos-session', JSON.stringify(session));
      localStorage.setItem('focusos-user', JSON.stringify(user));
      
      return { data: { user, session }, error: null };
    },
    
    signOut: async () => {
      localStorage.removeItem('focusos-session');
      localStorage.removeItem('focusos-user');
      return { error: null };
    },
    
    onAuthStateChange: () => ({
      data: { subscription: { unsubscribe: () => {} } }
    })
  },
  
  from: () => ({
    select: () => ({ eq: () => ({ data: [], error: null }) }),
    insert: () => ({ select: () => ({ single: async () => ({ data: null, error: null }) }) }),
    update: () => ({ eq: () => ({ data: [], error: null }) })
  })
};