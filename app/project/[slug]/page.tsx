import styles from './page.module.css';
import type { Metadata, ResolvingMetadata } from 'next';
import Image from 'next/image';
import { NextPage } from 'next';
import { notFound } from 'next/navigation';
import Badge from '@/components/Badge';
import { ButtonLink } from '@/components/Button';
import Table, {
  TableHead,
  TableBody,
  TableCell,
  TableHeadCell,
  TableRow,
} from '@/components/Table';
import { fetchProjectById } from '@/services/projects';
import { BASE_META, getProjectSchema } from '@/utils/metadata';
import { SVGProps } from 'react';

export interface Props {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ id: string }>;
}

export async function generateMetadata(
  { searchParams }: Props,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const { id } = await searchParams;

  const project = await fetchProjectById(parseInt(id));

  const parentMetadata = await parent;
  const orgImages = [...(parentMetadata.openGraph?.images || [])];
  const twitterImages = [...(parentMetadata.twitter?.images || [])];

  const articleUrl = `${BASE_META.siteUrl}/projects/${project?.slug || ''}?id=${
    project?.id || ''
  }`;
  const title = project?.title || '';
  const description = project?.summary || '';

  if (project) {
    orgImages.unshift({
      url: project?.captions[0]?.src,
      width: 1200,
      height: 630,
    });
    twitterImages.unshift({
      url: project?.captions[0]?.src,
      alt: `${project.title} capture`,
    });
  }

  return {
    title,
    description,
    openGraph: {
      type: 'article',
      images: orgImages,
      title,
      description,
      url: articleUrl,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      site: BASE_META.siteUrl,
      creator: BASE_META.twitterUser,
      images: twitterImages,
    },
  };
}

const Project: NextPage<Props> = async (pageProps) => {
  const { searchParams } = pageProps;
  const { id } = await searchParams;

  if (!id) return notFound();
  const project = await fetchProjectById(parseInt(id));
  if (!project) return notFound();

  const techs = Object.freeze(project.technologies);
  type Category = keyof typeof techs;
  const categories = Object.keys(techs) as Category[];

  return (
    <main className={styles['page']}>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: getProjectSchema(project) }}
      />
      <section>
        <div className={styles['heading']}>
          <div className={styles['project-logo__wrapper']}>
            <Image
              className={styles['project-logo']}
              src={project?.icon?.src}
              width={150}
              height={100}
              loading='eager'
              placeholder='blur'
              blurDataURL={project?.icon?.placeholder || project?.icon?.src}
              quality={100}
              alt={project?.icon?.alt}
            />
          </div>
          <div className={`${styles['header_container']}`}>
            <h1 className={`${styles['title']}`}>{project?.title}</h1>
            <div className={`${styles['header_container-inner']}`}>
              <h2 className={`${styles['subtitle']}`}>{project?.subtitle}</h2>
              <span className={`${styles['date']}`}>{project?.date}</span>
            </div>
          </div>
        </div>

        <div>
          <h3 className={`${styles['section__title']}`}>Summary</h3>
          <p>{project?.summary}</p>
        </div>
        <div className={styles['links']}>
          <ul className={styles['links__container']}>
            {project?.demo && (
              <li>
                <a
                  target='_blank'
                  href={project?.demo}
                >
                  <ButtonLink color='primary'>
                    <PlaySVG /> Live Demo
                  </ButtonLink>
                </a>
              </li>
            )}
            {project?.source_code && (
              <li>
                <a
                  target='_blank'
                  href={project?.source_code}
                >
                  <ButtonLink variant='outline'>
                    <CodeSVG /> Repository
                  </ButtonLink>
                </a>
              </li>
            )}
          </ul>
        </div>
        <div>
          <h3 className={`${styles['section__title']}`}>Tech Stack</h3>
          <Table
            doubleEntry={true}
            size='sm'
            fullWidth={true}
          >
            <TableHead>
              {['technologies'].map((title) => (
                <TableHeadCell
                  colSpan={2}
                  key={title}
                >
                  {title}
                </TableHeadCell>
              ))}
            </TableHead>
            <TableBody>
              {categories.map((category) => (
                <TableRow key={category}>
                  <TableCell>{category}</TableCell>
                  <TableCell>
                    <div className={styles['tech__list']}>
                      {category in techs ? (
                        techs[category]?.map((tech: string) => (
                          <Badge
                            key={tech}
                            variant='subtle'
                            size='sm'
                            color='secondary'
                          >
                            {tech}
                          </Badge>
                        ))
                      ) : (
                        <></>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        <div className={styles['features']}>
          <h3 className={`${styles['section__title']}`}>Features</h3>
          <div>
            <ul className='list'>
              {project?.features.map((feature) => (
                <li
                  key={feature}
                  className='list__item'
                >
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div>
          <h3 className={`${styles['section__title']}`}>Screenshots </h3>

          <div
            className={`${styles['screenshots__container']} ${project?.captions[0]?.width === 'full' ? styles['full-width'] : ''}`}
          >
            {project?.captions.map((img, i) => (
              <div
                className={`${styles['screenshots__wrapper']} ${img.width === 'full' ? styles['full-width'] : ''}`}
                key={img?.src}
              >
                <Image
                  className={`${styles['screenshots']} ${img.width === 'full' ? styles['full-width'] : ''}`}
                  src={img?.src}
                  alt={img?.src
                    .split('/')
                    .at(-1)
                    ?.replace('.png', '')
                    .replace('.gif', '') || 'screenshot-' + i+1}
                  width={900}
                  height={1200}
                  placeholder='blur'
                  loading='lazy'
                  blurDataURL={img?.placeholder || img?.src}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Project;

const PlaySVG = (props: SVGProps<SVGSVGElement>) => (
  <svg
    stroke='currentColor'
    fill='none'
    strokeWidth={2}
    viewBox='0 0 24 24'
    strokeLinecap='round'
    strokeLinejoin='round'
    height='200px'
    width='200px'
    xmlns='http://www.w3.org/2000/svg'
    {...props}
  >
    <circle
      cx={12}
      cy={12}
      r={10}
    />
    <polygon points='10 8 16 12 10 16 10 8' />
  </svg>
);
const CodeSVG = (props: SVGProps<SVGSVGElement>) => (
  <svg
    stroke='currentColor'
    fill='none'
    strokeWidth={2}
    viewBox='0 0 24 24'
    strokeLinecap='round'
    strokeLinejoin='round'
    height='200px'
    width='200px'
    xmlns='http://www.w3.org/2000/svg'
    {...props}
  >
    <path d='m18 16 4-4-4-4' />
    <path d='m6 8-4 4 4 4' />
    <path d='m14.5 4-5 16' />
  </svg>
);