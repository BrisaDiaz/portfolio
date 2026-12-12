import { TechStack } from '@types'
import { getLogosMap } from './logos';
import { group } from 'console';

const BASE_URL = 'https://api.npoint.io/5b5ac9422e8d33a9e00d';

async function getTechStack(): Promise<TechStack[] | null> {
  try {
    const res = await fetch(BASE_URL, { cache: 'no-store' });
    const data = await res.json();
    const logoMap = await getLogosMap();
    const sorted = data.sort((a: TechStack, b: TechStack) => a.id < b.id);

    if (!logoMap) return sorted;

    return sorted.map((group: TechStack) => ({
      ...group,
      technologies: group.technologies.map((tech) => ({
        ...tech,
        logo_url: tech.logo_key in logoMap ? logoMap[tech.logo_key] : null,
      })),
    }));
  } catch (error) {
    console.error(error);
    return null;
  }
}

export { getTechStack }
