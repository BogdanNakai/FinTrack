export const getStorage = <DataStore>(
  key: string,
  defaultValue: DataStore,
): DataStore => {
  let data: string | null;

  try {
    data = localStorage.getItem(key);
  } catch (error) {
    console.error(`Error reading localStorage key "${key}":`, error);
    return defaultValue;
  }

  if (!data) {
    return defaultValue;
  }

  try {
    return JSON.parse(data) as DataStore;
  } catch (error) {
    console.error(
      `Error parsing data from localStorage for key "${key}":`,
      error,
    );
    return defaultValue;
  }
};

export const setStorage = <DataStore>(key: string, data: DataStore) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error(`Error saving data to localStorage for key "${key}":`, error);
  }
};

export const removeStorage = (key: string) => {
  try {
    localStorage.removeItem(key);
  } catch (error) {
    console.error(`Error removing localStorage key "${key}":`, error);
  }
};
