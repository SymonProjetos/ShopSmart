import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { authenticateUser } from '../services/auth/authService';
import { ProfileService } from '../services/Profile/ProfileService';

const AuthContext = createContext(null);

const PROFILE_DEFAULTS = {
  telefone: '',
  cep: '',
  endereco: '',
  numero: '',
  bairro: '',
  cidade: '',
  estado: '',
  perfilExcluido: false,
};

function normalizeUserProfile(user) {
  if (!user) {
    return null;
  }

  return {
    ...PROFILE_DEFAULTS,
    ...user,
    perfilExcluido: user.perfilExcluido === true,
  };
}

export function AuthProvider({ children }) {
  const [authenticatedUser, setAuthenticatedUser] = useState(null);
  const [deletedProfileSnapshot, setDeletedProfileSnapshot] = useState(null);

  useEffect(() => {
    async function loadUser() {
      try {
        const savedUser = await AsyncStorage.getItem('authenticatedUser');

        if (savedUser) {
          setAuthenticatedUser(normalizeUserProfile(JSON.parse(savedUser)));
        }
      } catch (error) {
        console.log('Erro ao carregar usuário:', error);
      }
    }

    loadUser();
  }, []);

  useEffect(() => {
    async function saveUser() {
      try {
        if (authenticatedUser) {
          await AsyncStorage.setItem('authenticatedUser', JSON.stringify(authenticatedUser));
        } else {
          await AsyncStorage.removeItem('authenticatedUser');
        }
      } catch (error) {
        console.log('Erro ao salvar usuário:', error);
      }
    }

    saveUser();
  }, [authenticatedUser]);

  const login = useCallback((user) => {
    const normalizedUser = normalizeUserProfile(user);

    setAuthenticatedUser(normalizedUser);
    setDeletedProfileSnapshot(null);
  }, []);

  const logout = useCallback(async () => {
    setAuthenticatedUser(null);
    setDeletedProfileSnapshot(null);

    await AsyncStorage.removeItem('authenticatedUser');
    await AsyncStorage.removeItem('@ShopSmart:token');
  }, []);

  const updateAuthenticatedUser = useCallback((nextUserData) => {
    setAuthenticatedUser((currentUser) => {
      const updatedUser =
        typeof nextUserData === 'function'
          ? nextUserData(currentUser || {})
          : {
              ...(currentUser || {}),
              ...nextUserData,
            };

      return normalizeUserProfile(updatedUser);
    });
  }, []);

  const deleteAuthenticatedUserProfile = useCallback(async () => {
    setAuthenticatedUser((currentUser) => {
      if (!currentUser || currentUser.perfilExcluido) {
        return currentUser;
      }

      setDeletedProfileSnapshot(currentUser);

      return {
        ...currentUser,
        perfilExcluido: true,
      };
    });

    try {
      if (authenticatedUser?.id) {
        await ProfileService.deleteProfile(authenticatedUser.id);
      }
    } catch (error) {
      console.log('Erro ao excluir perfil no backend:', error);
    }
  }, [authenticatedUser]);

  const restoreAuthenticatedUserProfile = useCallback(async () => {
    if (!authenticatedUser?.id) {
      setDeletedProfileSnapshot(null);
      return;
    }

    try {
      const restoredUser = await ProfileService.restoreProfile(authenticatedUser.id);
      setAuthenticatedUser(normalizeUserProfile(restoredUser));
      setDeletedProfileSnapshot(null);
    } catch (error) {
      console.log('Erro ao restaurar perfil no backend:', error);
      setAuthenticatedUser((currentUser) => {
        const restoredUserLocal = deletedProfileSnapshot ?? currentUser;

        if (!restoredUserLocal) {
          return currentUser;
        }

        return normalizeUserProfile({
          ...restoredUserLocal,
          perfilExcluido: false,
        });
      });
      setDeletedProfileSnapshot(null);
    }
  }, [authenticatedUser, deletedProfileSnapshot]);

  const loginWithCredentials = useCallback(async (email, senha) => {
    try {
      const authData = await authenticateUser(email, senha);

      if (!authData) {
        return null;
      }

      const { accessToken, user } = authData;

      await AsyncStorage.setItem('@ShopSmart:token', accessToken);

      const normalizedUser = normalizeUserProfile(user);
      setAuthenticatedUser(normalizedUser);

      await AsyncStorage.setItem('authenticatedUser', JSON.stringify(normalizedUser));

      return normalizedUser;
    } catch (error) {
      console.log('Erro no login:', error);
      return null;
    }
  }, []);

  const value = useMemo(
    () => ({
      authenticatedUser,
      isAuthenticated: Boolean(authenticatedUser),
      login,
      loginWithCredentials,
      logout,
      updateAuthenticatedUser,
      deleteAuthenticatedUserProfile,
      restoreAuthenticatedUserProfile,
    }),
    [
      authenticatedUser,
      deleteAuthenticatedUserProfile,
      login,
      loginWithCredentials,
      logout,
      restoreAuthenticatedUserProfile,
      updateAuthenticatedUser,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth deve ser usado dentro de AuthProvider.');
  }

  return context;
}
