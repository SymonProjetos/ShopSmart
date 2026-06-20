import { apiPatch } from '../api/apiAxios';

export const EditProfileService = {
  updateProfile: async (userId, userData) => {
    try {
      return await apiPatch(`/users/${userId}`, userData);
    } catch (error) {
      console.error('Erro no EditProfileService ao atualizar perfil:', error);
      throw error;
    }
  },
};
