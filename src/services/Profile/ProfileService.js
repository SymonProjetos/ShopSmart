import { apiDelete, apiPatch } from '../api/apiAxios';

export const ProfileService = {
  deleteProfile: async (userId) => {
    try {
      await apiDelete(`/users/${userId}`);
      return { success: true };
    } catch (error) {
      console.error('Erro no ProfileService ao excluir perfil:', error);
      throw error;
    }
  },

  restoreProfile: async (userId) => {
    try {
      return await apiPatch(`/users/${userId}`, {
        perfilExcluido: false,
      });
    } catch (error) {
      console.error('Erro no ProfileService ao restaurar perfil:', error);
      throw error;
    }
  },
};
