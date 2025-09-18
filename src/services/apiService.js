import axios from 'axios';

// Base URLs for API directories
const APIS_GURU_BASE_URL = 'https://api.apis.guru/v2';

// Static fallback list of APIs
const staticApis = [
  {
    API: 'OpenWeatherMap',
    Description: 'Get current weather data and forecasts',
    Auth: 'apiKey',
    HTTPS: true,
    Cors: 'yes',
    Link: 'https://openweathermap.org/api',
    Source: 'Static Fallback',
  },
  {
    API: 'Cat Facts',
    Description: 'Get random cat facts',
    Auth: 'None',
    HTTPS: true,
    Cors: 'yes',
    Link: 'https://catfact.ninja/fact',
    Source: 'Static Fallback',
  },
  {
    API: 'CoinGecko',
    Description: 'Cryptocurrency prices and market data',
    Auth: 'None',
    HTTPS: true,
    Cors: 'yes',
    Link: 'https://www.coingecko.com/en/api',
    Source: 'Static Fallback',
  },
  {
    API: 'NewsAPI',
    Description: 'Get news articles from various sources',
    Auth: 'apiKey',
    HTTPS: true,
    Cors: 'yes',
    Link: 'https://newsapi.org',
    Source: 'Static Fallback',
  },
];

// Normalize API data from different sources into a consistent format
const normalizeApiData = (api, source) => {
  if (source === 'static') {
    return {
      API: api.API,
      Description: api.Description,
      Auth: api.Auth || 'None',
      HTTPS: api.HTTPS,
      Cors: api.Cors || 'unknown',
      Link: api.Link,
      Source: api.Source,
    };
  } else if (source === 'apisguru') {
    const swaggerUrl = api.versions[api.preferred]?.swaggerYamlUrl || api.versions[api.preferred]?.swaggerJsonUrl || '';
    return {
      API: api.info.title,
      Description: api.info.description || 'No description available',
      Auth: 'unknown',
      HTTPS: true,
      Cors: 'unknown',
      Link: swaggerUrl,
      Source: 'APIs.guru',
    };
  }
  return null;
};

// Function to get random APIs (combined from APIs.guru and static list)
export const getRandomApis = async () => {
  try {
    const staticRandomApis = [];
    const staticCopy = [...staticApis];
    for (let i = 0; i < 2 && staticCopy.length > 0; i++) {
      const randomIndex = Math.floor(Math.random() * staticCopy.length);
      const api = staticCopy.splice(randomIndex, 1)[0];
      staticRandomApis.push(normalizeApiData(api, 'static'));
    }

    const apisGuruResponse = await axios.get(`${APIS_GURU_BASE_URL}/list.json`);
    const apisGuruData = apisGuruResponse.data;
    const apisGuruKeys = Object.keys(apisGuruData);
    const randomGuruApis = [];
    for (let i = 0; i < 2 && apisGuruKeys.length > 0; i++) {
      const randomIndex = Math.floor(Math.random() * apisGuruKeys.length);
      const apiKey = apisGuruKeys.splice(randomIndex, 1)[0];
      const normalizedApi = normalizeApiData(apisGuruData[apiKey], 'apisguru');
      if (normalizedApi) randomGuruApis.push(normalizedApi);
    }

    return [...staticRandomApis, ...randomGuruApis];
  } catch (error) {
    console.error('Error fetching random APIs:', error);
    return staticApis.map(api => normalizeApiData(api, 'static'));
  }
};

// Function to search APIs by name or description (combined from APIs.guru and static list)
export const searchApis = async (query) => {
  try {
    const staticResults = staticApis
      .filter(api =>
        api.API.toLowerCase().includes(query.toLowerCase()) ||
        api.Description.toLowerCase().includes(query.toLowerCase())
      )
      .map(api => normalizeApiData(api, 'static'));

    const apisGuruResponse = await axios.get(`${APIS_GURU_BASE_URL}/list.json`);
    const apisGuruData = apisGuruResponse.data;
    const apisGuruApis = Object.values(apisGuruData)
      .filter(api =>
        api.info.title.toLowerCase().includes(query.toLowerCase()) ||
        (api.info.description && api.info.description.toLowerCase().includes(query.toLowerCase()))
      )
      .map(api => normalizeApiData(api, 'apisguru'));

    return [...staticResults, ...apisGuruApis.filter(Boolean)];
  } catch (error) {
    console.error('Error searching APIs:', error);
    return staticApis
      .filter(api =>
        api.API.toLowerCase().includes(query.toLowerCase()) ||
        api.Description.toLowerCase().includes(query.toLowerCase())
      )
      .map(api => normalizeApiData(api, 'static'));
  }
};

// Function to make a test API request
export const testApiRequest = async (url, method = 'GET', headers = {}, body = null) => {
  try {
    const config = {
      method,
      url,
      headers,
      data: body,
      timeout: 10000,
    };

    const startTime = Date.now();
    const response = await axios(config);
    const endTime = Date.now();

    return {
      status: response.status,
      statusText: response.statusText,
      data: response.data,
      headers: response.headers,
      responseTime: endTime - startTime,
    };
  } catch (error) {
    if (error.response) {
      return {
        status: error.response.status,
        statusText: error.response.statusText,
        data: error.response.data,
        headers: error.response.headers,
        error: true,
        message: error.response.statusText || 'Request failed',
      };
    } else if (error.request) {
      return {
        error: true,
        message: 'No response received from server. Check the URL or network connection.',
        request: error.request,
      };
    } else if (error.code === 'ECONNABORTED') {
      return {
        error: true,
        message: 'Request timed out. The server took too long to respond.',
      };
    } else {
      return {
        error: true,
        message: error.message || 'An unexpected error occurred while testing the API.',
      };
    }
  }
};