import { ExternalLink, Github } from 'lucide-react';

export function PersonalLinks({ project }: { project: { title: string; demo: string; github: string } }) {
  return (
    <div className="personal-links">
      <a href={project.demo} target="_blank" rel="noopener noreferrer" aria-label={project.title + ' 데모 실행 (새 창)'}>
        데모 실행 <ExternalLink size={16} aria-hidden="true" />
      </a>
      <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={project.title + ' GitHub (새 창)'}>
        <Github size={17} aria-hidden="true" /> GitHub
      </a>
    </div>
  );
}
