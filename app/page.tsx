import styles from './page.module.css';
import ProjectsContainer from '@/ui/ProjectsContainer';
import HeroSection from '@/ui/HeroSection';
import { Options } from '@/components/SVG';
import { ButtonLink } from '@/components/Button';
import TechCard from '@/components/TechCard';
import NextLink from 'next/link';
import { getProjects } from '@/services/projects';
import { getTechStack } from '@/services/technologies';
import { getHeroData } from '@/services/layout';
import { getProjectListSchema, getTechnologiesSchema } from '@/utils/metadata';

async function Home() {
  const projects = await getProjects();
  const hero = await getHeroData();
  const technologies = await getTechStack();
  return (
    <main>
      {technologies && (
        <script
          type='application/ld+json'
          dangerouslySetInnerHTML={{
            __html: getTechnologiesSchema(technologies),
          }}
        />
      )}
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: getProjectListSchema(projects) }}
      />
      <HeroSection data={hero} />

      <section id='projects'>
        <div className={styles['page__section-title']}>
          <h2>Projects</h2>
        </div>
        <NextLink
          href='/projects'
          passHref={true}
        >
          <ButtonLink
            className='tooltip tooltip--right'
            data-tooltip='Advance search'
            aria-label='advance projects search'
            color='primary'
            isIconButton={true}
          >
            <Options />
          </ButtonLink>
        </NextLink>
        <ProjectsContainer
          projects={projects}
          className={styles['projects__container']}
        />
      </section>

      <section id='technologies'>
        <div className={styles['page__section-title']}>
          <h2>Tech Stack</h2>
        </div>
        <div className={styles['techs__grid']}>
          {technologies?.map((cat) => (
            <TechCard
              key={cat.category}
              data={cat}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
export default Home;
