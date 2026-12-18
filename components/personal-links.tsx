import { BookOpen, ExternalLink, Github } from 'lucide-react';

export function ArticleLink({ href, children }: { href: string; children: string }) {
  return (
    <a href={href} className="all-projects mt-1" target="_blank" rel="noopener noreferrer">
      <BookOpen size={16} aria-hidden="true" className="shrink-0" />
      <span>기술 글 · {children}</span>
      <ExternalLink size={14} aria-hidden="true" className="shrink-0" />
      <span className="sr-only"> (새 창)</span>
    </a>
  );
}

export function PersonalLinks({ project }: { project: { title: string; demo: string; github: string; storybook?: string } }) {
  return (
    <div className="personal-links">
      <a href={project.demo} target="_blank" rel="noopener noreferrer" aria-label={project.title + ' 데모 실행 (새 창)'}>
        데모 실행 <ExternalLink size={16} aria-hidden="true" />
      </a>
      <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={project.title + ' GitHub (새 창)'}>
        <Github size={17} aria-hidden="true" /> GitHub
      </a>
      {project.storybook && (
        <a href={project.storybook} target="_blank" rel="noopener noreferrer" aria-label={project.title + ' Storybook (새 창)'}>
          <BookOpen size={16} aria-hidden="true" /> Storybook
        </a>
      )}
    </div>
  );
}
