import React, { useEffect, useState } from 'react';
import Manifest from '@mnfst/sdk';
import config from '../constants.js';
import { BookOpenIcon, BuildingStorefrontIcon, UserCircleIcon, ArrowLeftOnRectangleIcon, StarIcon } from '@heroicons/react/24/outline';

const manifest = new Manifest();

const DashboardPage = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState('recipes');
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (activeTab === 'recipes') {
      loadRecipes();
    }
  }, [activeTab]);

  const loadRecipes = async () => {
    setLoading(true);
    try {
      const response = await manifest.from('Recipe').find({ include: ['author'] });
      setRecipes(response.data);
    } catch (error) {
      console.error('Failed to load recipes:', error);
    } finally {
      setLoading(false);
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'recipes':
        return <RecipeList recipes={recipes} loading={loading} />;
      case 'restaurants':
        return <div className="p-6"><h2 className="text-xl font-semibold text-gray-800">Restaurants</h2><p className="text-gray-500 mt-2">Restaurant discovery feature coming soon!</p></div>;
      case 'profile':
        return <div className="p-6"><h2 className="text-xl font-semibold text-gray-800">My Profile</h2><p className="text-gray-500 mt-2">Profile editing feature coming soon!</p></div>;
      default:
        return null;
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md flex flex-col">
        <div className="p-6 text-2xl font-bold text-blue-600 border-b">FlavorFusion</div>
        <nav className="flex-1 p-4 space-y-2">
          <TabButton icon={BookOpenIcon} label="Recipes" isActive={activeTab === 'recipes'} onClick={() => setActiveTab('recipes')} />
          <TabButton icon={BuildingStorefrontIcon} label="Restaurants" isActive={activeTab === 'restaurants'} onClick={() => setActiveTab('restaurants')} />
          <TabButton icon={UserCircleIcon} label="My Profile" isActive={activeTab === 'profile'} onClick={() => setActiveTab('profile')} />
        </nav>
        <div className="p-4 border-t">
          <div className="flex items-center space-x-3 mb-4">
            <img src={user.avatar?.thumbnail || `https://ui-avatars.com/api/?name=${user.name}&background=random`} alt={user.name} className="w-10 h-10 rounded-full" />
            <div>
                <p className="font-semibold text-gray-800">{user.name}</p>
                <p className="text-xs text-gray-500 capitalize">{user.role}</p>
            </div>
          </div>
          <button onClick={onLogout} className="w-full flex items-center justify-center space-x-2 text-sm text-gray-600 hover:bg-red-50 hover:text-red-600 rounded-lg p-2 transition-colors">
            <ArrowLeftOnRectangleIcon className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <div className="p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">Welcome back, {user.name}!</h1>
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

const TabButton = ({ icon: Icon, label, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center space-x-3 p-3 rounded-lg text-left font-medium transition-colors ${
      isActive
        ? 'bg-blue-50 text-blue-600'
        : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
    }`}
  >
    <Icon className="w-6 h-6" />
    <span>{label}</span>
  </button>
);

const RecipeList = ({ recipes, loading }) => {
  if (loading) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => <RecipeCardSkeleton key={i} />)}
        </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {recipes.map(recipe => (
        <div key={recipe.id} className="bg-white rounded-lg shadow-md overflow-hidden transition-transform hover:scale-105">
          <img src={recipe.photo?.small || 'https://placehold.co/400x300'} alt={recipe.title} className="w-full h-48 object-cover" />
          <div className="p-4">
            <span className="text-xs bg-blue-100 text-blue-800 font-semibold px-2 py-1 rounded-full">{recipe.cuisine || 'General'}</span>
            <h3 className="text-lg font-semibold text-gray-900 mt-2 truncate">{recipe.title}</h3>
            <p className="text-sm text-gray-600 mt-1">By {recipe.author?.name || 'Anonymous'}</p>
            <div className="flex items-center mt-3 text-sm text-gray-500">
                <p>{recipe.prepTime || 'N/A'} min prep</p>
                <span className="mx-2">•</span>
                <p>{recipe.cookTime || 'N/A'} min cook</p>
            </div>
             <div className="flex items-center mt-3">
                <StarIcon className="w-5 h-5 text-yellow-400" />
                <span className="text-gray-600 text-sm font-medium ml-1">4.5 (21 reviews)</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

const RecipeCardSkeleton = () => (
    <div className="bg-white rounded-lg shadow-md overflow-hidden animate-pulse">
        <div className="w-full h-48 bg-gray-300"></div>
        <div className="p-4">
            <div className="h-4 bg-gray-300 rounded w-1/4"></div>
            <div className="h-6 bg-gray-300 rounded w-3/4 mt-2"></div>
            <div className="h-4 bg-gray-300 rounded w-1/2 mt-2"></div>
             <div className="h-4 bg-gray-300 rounded w-full mt-3"></div>
        </div>
    </div>
);


export default DashboardPage;
