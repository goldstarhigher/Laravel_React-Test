import React, { useState } from 'react';
import { useQuery } from 'react-query';
import { musicService } from '../services/musicService';
import MusicCard from '../components/MusicCard';
import SuggestMusicForm from '../components/SuggestMusicForm';
import LoadingSpinner from '../components/LoadingSpinner';
import { PlusIcon } from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

const HomePage = () => {
  const [showSuggestForm, setShowSuggestForm] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const {
    data: top5,
    isLoading: loadingTop5,
    error: errorTop5
  } = useQuery('top5-musics', musicService.getTop5);

  const {
    data: others,
    isLoading: loadingOthers,
    error: errorOthers
  } = useQuery(['other-musics', currentPage], 
    () => musicService.getOthers(currentPage), 
    { keepPreviousData: true }
  );

  const handleSuggestSuccess = () => {
    setShowSuggestForm(false);
    toast.success('Sugestão enviada com sucesso!');
  };

  if (loadingTop5) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <LoadingSpinner size="xlarge" />
      </div>
    );
  }

  if (errorTop5) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <div className="text-center">
          <p className="text-red-600 text-lg">Erro ao carregar as músicas</p>
          <button 
            onClick={() => window.location.reload()}
            className="mt-4 bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700"
          >
            Tentar novamente
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="gradient-bg text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-4">
            Tião Carreiro & Pardinho
          </h1>
          <p className="text-xl mb-8 opacity-90">
            As 5 músicas mais tocadas da dupla lendária do sertanejo
          </p>
          <button
            onClick={() => setShowSuggestForm(true)}
            className="bg-white text-indigo-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center"
          >
            <PlusIcon className="h-5 w-5 mr-2" />
            Sugerir Música
          </button>
        </div>
      </div>

      {/* Top 5 Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
          Top 5 Mais Tocadas
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {top5?.map((music, index) => (
            <MusicCard 
              key={music.id} 
              music={music} 
              rank={index + 1}
              isTop5={true}
            />
          ))}
        </div>
      </div>

      {/* Other Songs Section */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Outras Músicas
          </h2>
          
          {loadingOthers ? (
            <LoadingSpinner className="py-8" />
          ) : errorOthers ? (
            <div className="text-center py-8">
              <p className="text-gray-600">Erro ao carregar outras músicas</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {others?.data?.map((music) => (
                  <MusicCard 
                    key={music.id} 
                    music={music} 
                    isTop5={false}
                  />
                ))}
              </div>

              {/* Pagination */}
              {others?.last_page > 1 && (
                <div className="flex justify-center mt-8 space-x-2">
                  <button
                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                    className="px-3 py-2 bg-gray-200 text-gray-700 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300"
                  >
                    Anterior
                  </button>
                  
                  <span className="px-3 py-2 text-gray-700">
                    Página {currentPage} de {others.last_page}
                  </span>
                  
                  <button
                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, others.last_page))}
                    disabled={currentPage === others.last_page}
                    className="px-3 py-2 bg-gray-200 text-gray-700 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300"
                  >
                    Próxima
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Suggest Music Modal */}
      {showSuggestForm && (
        <SuggestMusicForm
          onClose={() => setShowSuggestForm(false)}
          onSuccess={handleSuggestSuccess}
        />
      )}
    </div>
  );
};

export default HomePage; 