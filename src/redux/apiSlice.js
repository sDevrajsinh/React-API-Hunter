import { createSlice } from '@reduxjs/toolkit';

const STORAGE_KEY = 'api_hunter_data';

const loadFromLocalStorage = () => {
    try {
        const serializedState = localStorage.getItem(STORAGE_KEY);
        if (serializedState === null) return undefined;
        return JSON.parse(serializedState);
    } catch (e) {
        console.error('Error loading from localStorage:', e);
        return undefined;
    }
};

const saveToLocalStorage = (state) => {
    try {
        const serializedState = JSON.stringify(state);
        localStorage.setItem(STORAGE_KEY, serializedState);
    } catch (e) {
        console.error('Error saving to localStorage:', e);
    }
};

const initialState = loadFromLocalStorage() || {
    savedApis: [],
    recentSearches: [],
    recentlyBrowsedApis: [],
    testConfigurations: [],
    loading: false,
    userPreferences: {
        resultsPerPage: 12,
    },
};

const apiSlice = createSlice({
    name: 'api',
    initialState,
    reducers: {
        setLoading: (state, action) => {
            state.loading = action.payload;
            saveToLocalStorage(state);
        },
        saveApi: (state, action) => {
            state.savedApis.push({ ...action.payload, savedAt: new Date().toISOString() });
            saveToLocalStorage(state);
        },
        removeApi: (state, action) => {
            state.savedApis = state.savedApis.filter(api => api.id !== action.payload);
            saveToLocalStorage(state);
        },
        updateApi: (state, action) => {
            const { id, updates } = action.payload;
            const index = state.savedApis.findIndex(api => api.id === id);
            if (index !== -1) {
                state.savedApis[index] = { ...state.savedApis[index], ...updates };
                saveToLocalStorage(state);
            }
        },
        addRecentSearch: (state, action) => {
            const term = action.payload;
            if (!term || typeof term !== 'string') return;
            state.recentSearches = [
                term.trim(),
                ...state.recentSearches.filter(t => t !== term.trim()),
            ].slice(0, 5);
            saveToLocalStorage(state);
        },
        clearRecentSearches: (state) => {
            state.recentSearches = [];
            saveToLocalStorage(state);
        },
        addBrowsedApi: (state, action) => {
            const api = action.payload;
            state.recentlyBrowsedApis = [
                api,
                ...state.recentlyBrowsedApis.filter(a => a.API !== api.API),
            ].slice(0, 5);
            saveToLocalStorage(state);
        },
        saveTestConfiguration: (state, action) => {
            state.testConfigurations.push(action.payload);
            saveToLocalStorage(state);
        },
        removeTestConfiguration: (state, action) => {
            state.testConfigurations = state.testConfigurations.filter(
                config => config.id !== action.payload
            );
            saveToLocalStorage(state);
        },
    },
});

export const {
    setLoading,
    saveApi,
    removeApi,
    updateApi,
    addRecentSearch,
    clearRecentSearches,
    addBrowsedApi,
    saveTestConfiguration,
    removeTestConfiguration,
} = apiSlice.actions;

export default apiSlice.reducer;