import { FolderKanban } from "lucide-react";
import { redirect } from "next/navigation";

import { ButtonLink } from "@/components/shared/button-link";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { auth } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import Project from "@/models/Project";
import ProjectMember from "@/models/ProjectMember";

export const metadata = { title: "Projects" };

export default async function ProjectsPage() {
  const session = await auth();
  if (!session?.user) redirect("/login");

  await connectDB();

  const memberships = await ProjectMember.find({
    userId: session.user.id,
    status: "active",
  })
    .select("projectId")
    .lean();

  const projects = await Project.find({
    _id: { $in: memberships.map((member) => member.projectId) },
  })
    .sort({ lastActivityAt: -1 })
    .lean();

  return (
    <div className="mx-auto w-full max-w-4xl space-y-8">
      <PageHeader
        title="Projects"
        description="Teams that have formed and are actually working."
      />

      {projects.length ? (
        <ul className="space-y-4">
          {projects.map((project) => (
            <li
              key={project._id.toString()}
              className="rounded-2xl border border-border/70 bg-card p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <h2 className="text-base font-semibold">{project.title}</h2>
                <Badge variant="secondary" className="capitalize">
                  {project.status}
                </Badge>
              </div>
              {project.objective ? (
                <p className="mt-2 text-sm text-muted-foreground">{project.objective}</p>
              ) : null}
              <Progress value={project.progress ?? 0} className="mt-4 h-1.5" />
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState
          icon={FolderKanban}
          title="No projects yet"
          description="A project starts when a Collaboration Card fills its roles and the team accepts the agreement. Until then, everything lives under My collaborations."
          action={
            <ButtonLink href="/explore" variant="outline" className="rounded-xl">
              Find something to join
            </ButtonLink>
          }
        />
      )}
    </div>
  );
}
