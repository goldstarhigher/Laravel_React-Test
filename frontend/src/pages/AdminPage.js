import React, { useState } from 'react';
import { useQuery, useQueryClient } from 'react-query';
import { musicService } from '../services/musicService';
import LoadingSpinner from '../components/LoadingSpinner';
import { 
  ClockIcon, 
  CogIcon 
} from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

const AdminPage = () => {
  const [activeTab, setActiveTab] = useState('pending');
  const queryClient = useQueryClient();

  const {
    data: pendingMusics,
    isLoading: loadingPending,
    error: errorPending
  } = useQuery('pending-musics', musicService.getPending, {
    enabled: activeTab === 'pending'
  });

  const handleMusicAction = async (action, musicId) => {
    try {
      switch (action) {
        case 'approve':
          await musicService.approveMusic(musicId);
          toast.success('Música aprovada com sucesso!');
          break;
        case 'reject':
          await musicService.rejectMusic(musicId);
          toast.success('Música rejeitada com sucesso!');
          break;
        case 'delete':
          await musicService.deleteMusic(musicId);
          toast.success('Música excluída com sucesso!');
          break;
        default:
          break;
      }
      
      // Invalidate and refetch queries
      queryClient.invalidateQueries('pending-musics');
      queryClient.invalidateQueries('top5-musics');
      queryClient.invalidateQueries('other-musics');
    } catch (error) {
      console.error('Error performing action:', error);
      toast.error(error.response?.data?.message || 'Erro ao executar ação');
    }
  };

  const tabs = [
    {
      id: 'pending',
      name: 'Sugestões Pendentes',
      icon: ClockIcon,
      count: pendingMusics?.length || 0
    }
  ];

  const renderContent = () => {
    if (activeTab === 'pending') {
      if (loadingPending) {
        return <LoadingSpinner className="py-8" />;
      }
      
      if (errorPending) {
        return (
          <div className="text-center py-8">
            <p className="text-red-600">Erro ao carregar sugestões pendentes</p>
          </div>
        );
      }

      return (
        <div className="space-y-4">
          {pendingMusics?.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-600">Nenhuma sugestão pendente no momento</p>
            </div>
          ) : (
            pendingMusics?.map((music) => (
              <div key={music.id} className="bg-gray-50 rounded-lg p-4 border">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {music.title}
                    </h3>
                    <p className="text-sm text-gray-600 mb-2">
                      Link: <a href={music.youtube_url} target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline">
                        {music.youtube_url}
                      </a>
                    </p>
                    <p className="text-xs text-gray-500">
                      Sugerido em: {new Date(music.created_at).toLocaleDateString('pt-BR')}
                    </p>
                  </div>
                  <div className="flex space-x-2 ml-4">
                    <button
                      onClick={() => handleMusicAction('approve', music.id)}
                      className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700"
                    >
                      Aprovar
                    </button>
                    <button
                      onClick={() => handleMusicAction('reject', music.id)}
                      className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700"
                    >
                      Rejeitar
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      );
    }

    return null;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Painel Administrativo
          </h1>
          <p className="text-gray-600">
            Gerencie as músicas e sugestões do site
          </p>
        </div>

        {/* Content */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
            <ClockIcon className="h-5 w-5 mr-2" />
            Sugestões Pendentes
            {pendingMusics?.length > 0 && (
              <span className="ml-2 bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full">
                {pendingMusics.length}
              </span>
            )}
          </h2>
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default AdminPage;