import ProjectCard from "./ProjectCard";

export default function ProjectGrid({ projects, tone = "cream" }) {
  if (!projects.length) {
    return (
      <div className="rounded-2xl border border-current/15 p-12 text-center text-current/55">
        No projects in this category yet — check back soon.
      </div>
    );
  }
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((p, i) => (
        <ProjectCard key={p.id} project={p} tone={tone} index={i} />
      ))}
    </div>
  );
}
