import { LogosMap } from '@types';
const BASE_URL = 'https://api.npoint.io/ffffb04a9a39a181c3cb';

async function getLogosMap(): Promise<LogosMap | null> {
  try {
    const res = await fetch(BASE_URL, { cache: 'no-store' });
    const data = await res.json();
    return data;
  } catch (error) {
    console.error(error);
    return null;
  }
}

export { getLogosMap };
