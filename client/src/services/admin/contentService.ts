import axiosInstance from '../axiosInstance';

export async function getSiteData(): Promise<Record<string, unknown>> {
  const { data } = await axiosInstance.get<Record<string, unknown>>('/site-data');
  return data;
}

export async function saveSiteData<T>(key: string, value: T): Promise<T> {
  const { data } = await axiosInstance.put<{ key: string; value: T }>(
    `/site-data/${encodeURIComponent(key)}`,
    { value }
  );
  return data.value;
}
