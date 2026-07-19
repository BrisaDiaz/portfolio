'use client';

import styles from './styles.module.css';
import { ButtonLink } from '@/components/Button';
import type { HeroData } from '@types';
import { useEffect, useRef, useState } from 'react';

export default function HeroSection({ data }: { data?: HeroData | null }) {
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
    <section
      ref={elementRef}
      className={`${styles['hero-section']} slide-box ${isInView ? 'visible' : ''}`}
      id='contact'
    >
      <article className={styles['introduction']}>
        <h1 className={styles['introduction__title']}>
          <span className={styles['introduction__subtitle']}>
            {data?.subtitle}
            <span className={styles['introduction__subtitle-inner']} />
          </span>
          <br />
          {data?.title}
        </h1>
        <p className={styles['introduction__text']}>{data?.text}</p>
        <div className={styles['contact-links']}>
          {data?.contact_links.map((link, i) => (
            <ButtonLink
              key={link?.url}
              color={i > 0 ? 'default' : 'primary'}
              variant={i > 0 ? 'outline' : 'solid'}
            >
              <a
                href={link?.url}
                target='_blank'
                rel='noreferrer'
              >
                {link?.name}
              </a>
            </ButtonLink>
          ))}
        </div>
      </article>
    </section>
  );
}
