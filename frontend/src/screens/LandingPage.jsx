import React from 'react';
import config from '../constants.js';
import { SparklesIcon, ShareIcon, BuildingStorefrontIcon } from '@heroicons/react/24/outline';

const LandingPage = ({ onLogin }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-gray-100 text-gray-800">
      <main>
        <div className="relative">
          <div aria-hidden="true" className="absolute inset-0 grid grid-cols-2 -space-x-52 opacity-40 dark:opacity-20">
              <div className="blur-[106px] h-56 bg-gradient-to-br from-blue-500 to-purple-400 dark:from-blue-700"></div>
              <div className="blur-[106px] h-32 bg-gradient-to-r from-cyan-400 to-sky-300 dark:to-indigo-600"></div>
          </div>
          <div className="max-w-7xl mx-auto px-6 md:px-12 xl:px-6">
            <div className="relative pt-36 ml-auto">
              <div className="lg:w-2/3 text-center mx-auto">
                <h1 className="text-gray-900 dark:text-white font-bold text-5xl md:text-6xl xl:text-7xl">Welcome to <span className="text-blue-600">FlavorFusion</span></h1>
                <p className="mt-8 text-gray-700 dark:text-gray-300 text-lg">Discover, create, and share amazing recipes from around the world. Your next favorite dish is just a click away.</p>
                <div className="mt-16 flex flex-wrap justify-center gap-y-4 gap-x-6">
                  <button
                    onClick={() => onLogin('demo@example.com', 'password')}
                    className="relative flex h-11 w-full items-center justify-center px-6 before:absolute before:inset-0 before:rounded-full before:bg-blue-600 before:transition before:duration-300 hover:before:scale-105 active:duration-75 active:before:scale-95 sm:w-max"
                  >
                    <span className="relative text-base font-semibold text-white">Try Demo</span>
                  </button>
                  <a
                    href={config.BACKEND_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative flex h-11 w-full items-center justify-center px-6 before:absolute before:inset-0 before:rounded-full before:border before:border-transparent before:bg-blue-50 before:bg-gradient-to-b before:transition before:duration-300 hover:before:scale-105 active:duration-75 active:before:scale-95 dark:before:border-gray-700 dark:before:bg-gray-800 sm:w-max"
                  >
                    <span className="relative text-base font-semibold text-blue-600 dark:text-white">Admin Panel</span>
                  </a>
                </div>
                <div className="hidden py-8 mt-16 border-y border-gray-100 dark:border-gray-800 sm:flex justify-between">
                  <div className="text-left">
                    <h6 className="text-lg font-semibold text-gray-700 dark:text-white">User-Friendly</h6>
                    <p className="mt-2 text-gray-500">Intuitive and easy to navigate.</p>
                  </div>
                  <div className="text-left">
                    <h6 className="text-lg font-semibold text-gray-700 dark:text-white">Community Driven</h6>
                    <p className="mt-2 text-gray-500">Share and discover with others.</p>
                  </div>
                  <div className="text-left">
                    <h6 className="text-lg font-semibold text-gray-700 dark:text-white">Fully Featured</h6>
                    <p className="mt-2 text-gray-500">Powered by Manifest.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default LandingPage;
