'use client';

import styles from './styles.module.css';
// import { Pulse } from '@/components/SVG';
import { ProjectStatus } from '@types';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

export interface Project {
  id: number;
  slug: string;
  date: string;
  title: string;
  subtitle: string;
  summary: string;
  logo: React.ReactNode;
  status: ProjectStatus;
  preview?: string;
}
interface Props extends React.HTMLAttributes<HTMLElement> {
  data: Project;
}
export default function Project(props: Props) {
  const { data, className, ...other } = props;
  const [isInView, setIsInView] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          // Disconnect observer after it triggers once
          if (elementRef.current) observer.unobserve(elementRef.current);
        }
      },
      { threshold: 0.2 }, // Triggers when 20% visible
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, []);
  return (
    <article
      ref={elementRef}
      {...other}
      className={`${styles['project']} ${className ?? ''} slide-box ${isInView ? 'visible' : ''}`}
    >
      {data.preview ? (
        <div className={styles['project__preview']}>
          <Image
            className={styles['project__preview-image']}
            src={data?.preview}
            width={900}
            height={1200}
            loading='eager'
            placeholder='blur'
            blurDataURL={data?.preview}
            quality={100}
            alt={`${data?.title} preview`}
          />
        </div>
      ) : (
        <></>
      )}
      <div className={styles['project__header']}>
        <div className={styles['project__logo']}>{data.logo}</div>
        <div className={styles['project__header_inner']}>
          <span className={styles['project__subtitle']}>{data.subtitle}</span>

          <div className={styles['project__title_container']}>
            <h3 className={styles['project__title']}>{data.title}</h3>
            <span className={styles['project__date']}>{data.date}</span>
          </div>
        </div>
        {/* {data.status ? (
          <span
            className={`tooltip tooltip--left ${styles['project__status']}`}
            data-tooltip={data.status}
          >
            <Pulse />
          </span>
        ) : (
          <></>
        )} */}
      </div>
      <p className={styles['project__summary']}>{data.summary}</p>
    </article>
  );
}
