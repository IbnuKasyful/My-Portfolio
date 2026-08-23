import { allProjects, archiveProjects, featuredProjects } from '@/data/projects';
import type { Project } from '@/data/types';

export { allProjects, archiveProjects, featuredProjects };

export function getProject(slug: string): Project | undefined {
  return allProjects.find((p) => p.slug === slug);
}

export function projectSlugs(): string[] {
  return allProjects.map((p) => p.slug);
}

const order: Project['category'][] = ['webapp', 'plugin', 'ecommerce', 'website'];

export const categoryLabels: Record<Project['category'], string> = {
  webapp: 'Web app',
  plugin: 'Plugin',
  ecommerce: 'E-commerce',
  website: 'Website',
};

export function byCategory(projects: Project[]) {
  return order
    .map((category) => ({
      category,
      label: categoryLabels[category],
      items: projects.filter((p) => p.category === category),
    }))
    .filter((group) => group.items.length > 0);
}
