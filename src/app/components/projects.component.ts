import { Component, computed, signal } from "@angular/core";
import { PROJECTS } from "../data/resume.data";
import { ProjectCategory } from "../models/portfolio.model";

@Component({
  selector: "app-projects",
  standalone: true,
  template: `
    <section id="projects" class="mx-auto max-w-5xl border-t border-zinc-800/80 px-6 py-20">
      <div class="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p class="font-mono text-xs uppercase tracking-widest text-orange-500">02 / Projects</p>
          <h2 class="mt-2 text-2xl font-bold text-zinc-100 sm:text-3xl">Systems Built</h2>
        </div>

        <div class="flex flex-wrap gap-2">
          @for (tab of tabs; track tab.key) {
            <button
              type="button"
              (click)="selectedCategory.set(tab.key)"
              [class]="
                selectedCategory() === tab.key
                  ? 'rounded-lg bg-orange-600 px-3.5 py-1.5 text-xs font-semibold text-white'
                  : 'rounded-lg border border-zinc-800 bg-zinc-900/70 px-3.5 py-1.5 text-xs font-medium text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
              "
            >
              {{ tab.label }}
            </button>
          }
        </div>
      </div>

      <div class="grid gap-6 md:grid-cols-3">
        @for (project of filteredProjects(); track project.id) {
          <article class="flex flex-col justify-between rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-colors hover:border-orange-500/50">
            <div>
              <p class="font-mono text-xs text-zinc-500">{{ project.context }}</p>
              <h3 class="mt-1.5 text-lg font-semibold text-zinc-100">{{ project.title }}</h3>
              <p class="mt-3 text-sm leading-relaxed text-zinc-400">
                {{ project.summary }}
              </p>

              <ul class="mt-4 space-y-2 border-t border-zinc-800/80 pt-4 text-xs leading-relaxed text-zinc-300">
                @for (item of project.highlights; track item) {
                  <li class="flex gap-2">
                    <span class="text-orange-500">–</span>
                    <span>{{ item }}</span>
                  </li>
                }
              </ul>
            </div>

            <div class="mt-5 flex flex-wrap gap-1.5 border-t border-zinc-800/80 pt-4">
              @for (tech of project.stack; track tech) {
                <span class="rounded bg-zinc-800 px-2 py-0.5 font-mono text-[11px] text-zinc-300">
                  {{ tech }}
                </span>
              }
            </div>
          </article>
        }
      </div>
    </section>
  `
})
export class ProjectsComponent {
  readonly tabs: { key: ProjectCategory; label: string }[] = [
    { key: "all", label: "All" },
    { key: "fullstack", label: "Full-Stack" },
    { key: "automation", label: "Automation" },
    { key: "ai", label: "AI & Verification" }
  ];

  readonly selectedCategory = signal<ProjectCategory>("all");

  readonly filteredProjects = computed(() => {
    const category = this.selectedCategory();
    return category === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === category);
  });
}
