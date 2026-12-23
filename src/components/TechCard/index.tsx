'use client';

import styles from './styles.module.css';
import Badge from '@/components/Badge';
import { TechStack } from '@types';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

interface Props extends React.HTMLAttributes<HTMLElement> {
  data: TechStack;
}
export default function TechCard(props: Props) {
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
      {...other}
      ref={elementRef}
      className={`${styles['card']} ${className ?? ''} slide-box ${isInView ? 'visible' : ''}`}
    >
      <h3 className={`${styles['card__title']}`}>{data?.category}</h3>
      <div className={`${styles['card__body']}`}>
        {data?.technologies?.map((tech) => (
          <a
            key={tech.name}
            href={tech.doc_url}
            target='_blank'
          >
            <Badge
              variant='subtle'
              size='sm'
              color='secondary'
            >
              {tech.logo_url ? (
                <Image
                  width={12}
                  height={12}
                  style={{ marginRight: '0.4rem' }}
                  alt={`${tech.logo_key}-logo`}
                  src={tech.logo_url}
                />
              ) : (
                <></>
              )}
              {tech.name}
            </Badge>
          </a>
        ))}
      </div>
    </article>
  );
}
