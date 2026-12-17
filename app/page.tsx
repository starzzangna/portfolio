import { CareerList } from '@/components/career-list';
import { FeaturedWork } from '@/components/featured-work';
import { careers, getPublishProjects, skillGroups } from '@/lib/site-data';

export default async function HomePage() {
  const publishing = await getPublishProjects();

  return (
    <div className="section-shell home pb-24">
      <FeaturedWork publishing={publishing.slice(0, 8)} />

      <section id="careers" tabIndex={-1} className="home-section">
        <h2>경력</h2>
        <CareerList items={careers} />
      </section>

      <section id="skills" tabIndex={-1} className="home-section">
        <h2>기술 및 활용 경험</h2>
        <dl>
          {skillGroups.map(group => (
            <div key={group.category} className="grid gap-2 border-t py-4 sm:grid-cols-[12rem_1fr]">
              <dt className="font-semibold">{group.category}</dt>
              <dd className="text-[var(--muted-foreground)]">{group.items.join(' · ')}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
