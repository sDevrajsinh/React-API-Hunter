import React, { createContext, useContext, useState, useEffect } from 'react';
import { debounce } from 'lodash';
import { toast } from 'react-toastify';

const ApiContext = createContext();
export const useApiContext = () => useContext(ApiContext);

// Data schema version
const STORAGE_VERSION = '1.0.0';

export const ApiContextProvider = ({ children }) => {
  const [savedApis, setSavedApis] = useState([]);
  const [recentSearches, setRecentSearches] = useState([]);
  const [favoriteCategories, setFavoriteCategories] = useState([]);
  const [browsedApis, setBrowsedApis] = useState([]);
  const [apiTestHistory, setApiTestHistory] = useState([]);
  const [userPreferences, setUserPreferences] = useState({
    theme: 'light',
    defaultView: 'grid',
    resultsPerPage: 12,
    autoSave: true,
  });
  const [loading, setLoading] = useState(false);

  // Helper to check available storage
  const checkStorageQuota = () => {
    try {
      const testKey = '__test__';
      const testData = 'a'.repeat(1024 * 1024); // 1MB test string
      localStorage.setItem(testKey, testData);
      localStorage.removeItem(testKey);
      return true;
    } catch (e) {
      toast.error('Local storage quota exceeded. Please clear some data.');
      return false;
    }
  };

  // Helper to validate data structure
  const validateData = (data, type) => {
    if (!data) return false;
    switch (type) {
      case 'savedApis':
        return Array.isArray(data) && data.every(api => api.id && (api.url || api.Link));
      case 'recentSearches':
        return Array.isArray(data) && data.every(term => typeof term === 'string');
      case 'favoriteCategories':
        return Array.isArray(data) && data.every(cat => typeof cat === 'string');
      case 'browsedApis':
        return Array.isArray(data) && data.every(api => api.id);
      case 'apiTestHistory':
        return Array.isArray(data) && data.every(test => test.id && test.testedAt);
      case 'userPreferences':
        return typeof data === 'object' && data.theme && data.defaultView;
      default:
        return false;
    }
  };

  // Load data with versioning and validation
  useEffect(() => {
    if (!checkStorageQuota()) return;

    const loadData = (key, setter, type) => {
      try {
        const stored = localStorage.getItem(key);
        if (stored) {
          const parsed = JSON.parse(stored);
          if (parsed.version !== STORAGE_VERSION) {
            toast.warn(`Migrating ${key} to version ${STORAGE_VERSION}`);
            if (key === 'savedApis') {
              parsed.data = parsed.data.map(api => ({ ...api, tags: api.tags || [] }));
            }
          }
          if (validateData(parsed.data, type)) {
            setter(parsed.data);
          } else {
            toast.error(`Invalid data format for ${key}. Resetting to default.`);
            localStorage.removeItem(key);
          }
        }
      } catch (error) {
        toast.error(`Error loading ${key}: ${error.message}`);
        localStorage.removeItem(key);
      }
    };

    loadData('savedApis', setSavedApis, 'savedApis');
    loadData('recentSearches', setRecentSearches, 'recentSearches');
    loadData('favoriteCategories', setFavoriteCategories, 'favoriteCategories');
    loadData('browsedApis', setBrowsedApis, 'browsedApis');
    loadData('apiTestHistory', setApiTestHistory, 'apiTestHistory');
    loadData('userPreferences', setUserPreferences, 'userPreferences');
  }, []);

  // Debounced save to localStorage
  const saveToStorage = debounce((key, data) => {
    if (checkStorageQuota()) {
      try {
        localStorage.setItem(key, JSON.stringify({ version: STORAGE_VERSION, data }));
      } catch (error) {
        toast.error(`Error saving ${key}: ${error.message}`);
      }
    }
  }, 500);

  useEffect(() => saveToStorage('savedApis', savedApis), [savedApis]);
  useEffect(() => saveToStorage('recentSearches', recentSearches), [recentSearches]);
  useEffect(() => saveToStorage('favoriteCategories', favoriteCategories), [favoriteCategories]);
  useEffect(() => saveToStorage('browsedApis', browsedApis), [browsedApis]);
  useEffect(() => saveToStorage('apiTestHistory', apiTestHistory), [apiTestHistory]);
  useEffect(() => saveToStorage('userPreferences', userPreferences), [userPreferences]);

  // Function to save an API
  const saveApi = (api) => {
    try {
      const exists = savedApis.some(savedApi =>
        savedApi.id === api.id ||
        savedApi.API === api.API ||
        savedApi.url === api.url
      );

      if (!exists) {
        const newApi = {
          ...api,
          id: api.id || `api_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          savedAt: new Date().toISOString(),
          tags: api.tags || [],
        };
        setSavedApis(prev => [newApi, ...prev]);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error saving API:', error);
      return false;
    }
  };

  // Function to remove a saved API
  const removeApi = (apiId) => {
    setSavedApis(prev => prev.filter(api => api.id !== apiId));
  };

  // Function to update an existing API
  const updateApi = (apiId, updates) => {
    setSavedApis(prev =>
      prev.map(api =>
        api.id === apiId ? { ...api, ...updates, updatedAt: new Date().toISOString() } : api
      )
    );
  };

  // Function to add a recent search
  const addRecentSearch = (searchTerm) => {
    if (!searchTerm?.trim()) return;

    const filteredSearches = recentSearches.filter(
      term => term.toLowerCase() !== searchTerm.toLowerCase()
    );

    setRecentSearches([searchTerm.trim(), ...filteredSearches].slice(0, 10));
  };

  // Function to clear recent searches
  const clearRecentSearches = () => {
    setRecentSearches([]);
  };

  // Function to add/remove favorite category
  const toggleFavoriteCategory = (category) => {
    setFavoriteCategories(prev => {
      const exists = prev.includes(category);
      if (exists) {
        return prev.filter(cat => cat !== category);
      } else {
        return [...prev, category].slice(0, 20);
      }
    });
  };

  // Function to add browsed API
  const addBrowsedApi = (api) => {
    if (!api?.API && !api?.name) return;

    const browsedApi = {
      ...api,
      browsedAt: new Date().toISOString(),
      id: api.id || `browsed_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    };

    setBrowsedApis(prev => {
      const filtered = prev.filter(
        item => item.API !== api.API && item.name !== api.name && item.url !== api.url
      );
      return [browsedApi, ...filtered].slice(0, 50);
    });
  };

  // Function to add test history entry
  const addTestHistory = (testData) => {
    const historyEntry = {
      id: `test_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      ...testData,
      testedAt: new Date().toISOString(),
    };

    setApiTestHistory(prev => [historyEntry, ...prev].slice(0, 100));
  };

  // Function to clear test history
  const clearTestHistory = () => {
    setApiTestHistory([]);
  };

  // Function to update user preferences
  const updatePreferences = (newPreferences) => {
    setUserPreferences(prev => ({ ...prev, ...newPreferences }));
  };

  // Function to get API statistics
  const getApiStats = () => {
    const totalSaved = savedApis.length;
    const totalTested = apiTestHistory.length;
    const categoriesUsed = [...new Set(savedApis.map(api => api.Category).filter(Boolean))].length;
    const recentActivity = apiTestHistory.filter(test => {
      const testDate = new Date(test.testedAt);
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      return testDate > weekAgo;
    }).length;

    return {
      totalSaved,
      totalTested,
      categoriesUsed,
      recentActivity,
      favoriteCategories: favoriteCategories.length,
    };
  };

  // Function to export user data
  const exportUserData = () => {
    const data = {
      savedApis,
      recentSearches,
      favoriteCategories,
      browsedApis,
      apiTestHistory,
      userPreferences,
      exportedAt: new Date().toISOString(),
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `api-explorer-data-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Function to import user data
  const importUserData = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = JSON.parse(e.target.result);

          if (data.savedApis) setSavedApis(data.savedApis);
          if (data.recentSearches) setRecentSearches(data.recentSearches);
          if (data.favoriteCategories) setFavoriteCategories(data.favoriteCategories);
          if (data.browsedApis) setBrowsedApis(data.browsedApis);
          if (data.apiTestHistory) setApiTestHistory(data.apiTestHistory);
          if (data.userPreferences) setUserPreferences(prev => ({ ...prev, ...data.userPreferences }));

          resolve(data);
        } catch (error) {
          reject(error);
        }
      };
      reader.onerror = () => reject(reader.error);
      reader.readAsText(file);
    });
  };

  // Function to clear all data
  const clearAllData = () => {
    setSavedApis([]);
    setRecentSearches([]);
    setFavoriteCategories([]);
    setBrowsedApis([]);
    setApiTestHistory([]);
    setUserPreferences({
      theme: 'light',
      defaultView: 'grid',
      resultsPerPage: 12,
      autoSave: true,
    });

    localStorage.removeItem('savedApis');
    localStorage.removeItem('recentSearches');
    localStorage.removeItem('favoriteCategories');
    localStorage.removeItem('browsedApis');
    localStorage.removeItem('apiTestHistory');
    localStorage.removeItem('userPreferences');
  };

  const contextValue = {
    savedApis,
    recentSearches,
    favoriteCategories,
    browsedApis,
    apiTestHistory,
    userPreferences,
    loading,
    setLoading,
    saveApi,
    removeApi,
    updateApi,
    addRecentSearch,
    clearRecentSearches,
    toggleFavoriteCategory,
    addBrowsedApi,
    addTestHistory,
    clearTestHistory,
    updatePreferences,
    getApiStats,
    exportUserData,
    importUserData,
    clearAllData,
  };

  return (
    <ApiContext.Provider value={contextValue}>
      {children}
    </ApiContext.Provider>
  );
};