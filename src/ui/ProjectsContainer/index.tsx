'use client';

import { forwardRef, useRef, useEffect } from 'react';
import styles from './styles.module.css';
import { Project } from '@types';
import ProjectCard from '@/components/ProjectCard';
import NextLink from 'next/link';
import {
  BookingApp,
  DeliveryApp,
  Ortex,
  PhotographerPage,
  PinterestClone,
  SmartBuy,
  TecnoRev,
  RandGen,
  Mocasa,
  Wikifit,
  Portfolio,
  Akade,
  QueueLab,
} from '@/components/Illustrations';

interface ProjectsContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  projects: Project[];
}
const ROW_HEIGHT = 8; // mismo valor que grid-auto-rows en CSS

const ProjectsContainer = forwardRef<HTMLDivElement, ProjectsContainerProps>(
  (props, ref) => {
    const { projects = [], className = '', ...other } = props;
    const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);

    useEffect(() => {
      const updateSpans = () => {
        itemRefs.current.forEach((el) => {
          if (!el) return;
          const height = el.getBoundingClientRect().height;
          const style = window.getComputedStyle(el);
          const marginBottom = parseFloat(style.marginBottom) || 0;
          const rowSpan = Math.ceil((height + marginBottom) / ROW_HEIGHT);
          el.style.gridRowEnd = `span ${rowSpan}`;
        });
      };

      const observer = new ResizeObserver(updateSpans);
      itemRefs.current.forEach((el) => {
        if (el) observer.observe(el);
      });

      updateSpans();
      return () => observer.disconnect();
    }, [projects]);

    return (
      <div
        {...other}
        className={`${styles['projects__container']} ${className}`}
        ref={ref}
      >
        {projects.map((project, index) => (
          <NextLink
            href={`/project/${project.slug}?id=${project.id}`}
            key={project.id}
            ref={(el) => {
              itemRefs.current[index] = el;
            }}
            className={`link-box ${styles['project__link']}`}
          >
            <ProjectCard
              className={styles['project']}
              data={{
                id: project.id,
                title: project.title,
                subtitle: project.subtitle,
                logo: <ProjectLogo name={project.slug} />,
                slug: project.slug,
                summary: project.summary,
                status: project.status,
                date: project.date,
                preview: project?.preview || project.captions[0]?.src,
              }}
            />
          </NextLink>
        ))}
      </div>
    );
  },
);
ProjectsContainer.displayName = 'ProjectsContainer';
export default ProjectsContainer;

function ProjectLogo({ name }: { name: string }) {
  if (name == 'pinterest-clone')
    return <PinterestClone fill='var(--primary-color)' />;
  if (name == 'akade') return <Akade fill='var(--primary-color)' />;
  if (name == 'queuelab') return <QueueLab fill='var(--primary-color)' />;
  if (name == 'randgen') return <RandGen fill='var(--primary-color)' />;
  if (name == 'mocasa') return <Mocasa fill='var(--primary-color)' />;
  if (name == 'smart-buy') return <SmartBuy fill='var(--primary-color)' />;
  if (name == 'tecno-rev') return <TecnoRev fill='var(--primary-color)' />;
  if (name == 'ORTEX-login') return <Ortex fill='var(--primary-color)' />;
  if (name == 'hotel-booker') return <BookingApp fill='var(--primary-color)' />;
  if (name == 'wikifit') return <Wikifit fill='var(--primary-color)' />;
  if (name == 'delivery-app')
    return <DeliveryApp fill='var(--primary-color)' />;
  if (name == 'photographer-portfolio')
    return <PhotographerPage fill='var(--primary-color)' />;
  return <Portfolio fill='var(--primary-color)' />;
}
