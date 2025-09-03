import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { XMarkIcon } from '@heroicons/react/24/outline';
import { musicService } from '../services/musicService';
import LoadingSpinner from './LoadingSpinner';
import toast from 'react-hot-toast';

const SuggestMusicForm = ({ onClose, onSuccess }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm();

  const watchYoutubeUrl = watch('youtube_url');

  const validateYouTubeUrl = (url) => {
    const regex = /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\/.+/;
    return regex.test(url) || 'Por favor, insira um link válido do YouTube';
  };

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      await musicService.suggest(data);
      onSuccess();
      toast.success('Sugestão enviada com sucesso! Aguarde a aprovação.');
    } catch (error) {
      console.error('Error suggesting music:', error);
      toast.error(error.response?.data?.message || 'Erro ao enviar sugestão');
    } finally {
      setIsSubmitting(false);
    }
  };

  const getYouTubeVideoId = (url) => {
    const regex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/i;
    const match = url?.match(regex);
    return match ? match[1] : null;
  };

  const videoId = getYouTubeVideoId(watchYoutubeUrl);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-screen overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-semibold text-gray-900">
            Sugerir Nova Música
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <XMarkIcon className="h-6 w-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4">
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
              Título da Música *
            </label>
            <input
              type="text"
              id="title"
              {...register('title', { 
                required: 'Título é obrigatório',
                minLength: { value: 2, message: 'Título deve ter pelo menos 2 caracteres' }
              })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              placeholder="Ex: Chico Mineiro"
            />
            {errors.title && (
              <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="youtube_url" className="block text-sm font-medium text-gray-700 mb-1">
              Link do YouTube *
            </label>
            <input
              type="url"
              id="youtube_url"
              {...register('youtube_url', { 
                required: 'Link do YouTube é obrigatório',
                validate: validateYouTubeUrl
              })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              placeholder="https://www.youtube.com/watch?v=..."
            />
            {errors.youtube_url && (
              <p className="mt-1 text-sm text-red-600">{errors.youtube_url.message}</p>
            )}
          </div>

          {/* YouTube Preview */}
          {videoId && (
            <div className="border rounded-md p-4 bg-gray-50">
              <p className="text-sm text-gray-600 mb-2">Preview:</p>
              <img
                src={`https://img.youtube.com/vi/${videoId}/mqdefault.jpg`}
                alt="YouTube thumbnail"
                className="w-full h-32 object-cover rounded"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
            </div>
          )}

          <div className="bg-blue-50 border border-blue-200 rounded-md p-4">
            <p className="text-sm text-blue-800">
              <strong>Importante:</strong> Sua sugestão será analisada por um administrador antes de ser aprovada e exibida no site.
            </p>
          </div>

          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
              disabled={isSubmitting}
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {isSubmitting ? (
                <>
                  <LoadingSpinner size="small" className="mr-2" />
                  Enviando...
                </>
              ) : (
                'Enviar Sugestão'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SuggestMusicForm; 