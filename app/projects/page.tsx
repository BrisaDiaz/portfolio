import PageClient from './page.client';
import { getProjects } from '@/services/projects';
import { type ProjectsFilterTags, type ProjectsTagType } from '@types';
import { getProjectsByTags, getTagProjectCounts } from '@/utils/projects';
import { notFound } from 'next/navigation';
import { getTags } from '@/services/tags';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Projects search',
};

interface PageProps {
  searchParams: Promise<{ tags: string; filter: string }>; // Changed to Promise
}

async function ProjectsSearch(props: PageProps) {
  // Await the searchParams promise
  const searchParams = await props.searchParams;

  const projectsTags = await getTags();
  if (!projectsTags) return notFound();
  const projects = await getProjects();
  if (!projects) return notFound();

  // Now you can safely access searchParams properties
  const urlTagsString = searchParams?.tags?.trim();
  const urlTags = urlTagsString?.length ? urlTagsString.split(',') : [];
  const urlFilter = searchParams?.filter;
  const resultProjects = getProjectsByTags(projects, urlTags);
  const resultsByTag = getTagProjectCounts(projects, [
    ...projectsTags.technologies,
    ...projectsTags.topics,
  ]);

  const projectsFilters: ProjectsFilterTags = {
    technologies: { tags: projectsTags.technologies, label: 'Technologies' },
    topics: { tags: projectsTags.topics, label: 'Topics' },
  };

  let defaultFilter = 'technologies';
  if (urlFilter && urlFilter in projectsFilters) {
    defaultFilter = urlFilter;
  }

  return (
    <PageClient
      defaultProjects={resultProjects}
      projects={projects}
      defaultTags={urlTags}
      resultsByTag={resultsByTag}
      filters={projectsFilters}
      defaultFilter={defaultFilter as ProjectsTagType}
    />
  );
}

export default ProjectsSearch;
