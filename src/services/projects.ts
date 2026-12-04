import { Project } from '@types'
const BASE_URL = 'https://api.npoint.io/cd0d57abcbf2d83157be'

async function getProjects(): Promise<Project[]> {
  try {
    const res = await fetch(BASE_URL, { cache: 'no-store' });
    const data = await res.json();
    return data.filter((project: Project) => project.visible).reverse();
  } catch (error) {
    console.error(error);
    return [];
  }
}

async function fetchProjectById(id: number): Promise<Project | null> {
  try {
    const res = await fetch(`${BASE_URL}/${id - 1}`);
    const data = await res.json();
    return data.visible ? data : null;
  } catch (error) {
    console.error(error);
    return null;
  }
}

export { getProjects, fetchProjectById }
