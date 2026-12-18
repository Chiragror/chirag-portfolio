import { Component } from "@angular/core";
import { SKILL_GROUPS } from "../data/resume.data";

@Component({
  selector: "app-skills",
  standalone: true,
  template: `
    <section id="skills" class="mx-auto max-w-5xl border-t border-zinc-800/80 px-6 py-20">
      <p class="font-mono text-xs uppercase tracking-widest text-orange-500">03 / Technical Stack</p>
      <h2 class="mt-2 text-2xl font-bold text-zinc-100 sm:text-3xl">Skills</h2>

      <div class="mt-10 grid gap-6 sm:grid-cols-2">
        @for (group of skillGroups; track group.label) {
          <div class="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
            <h3 class="font-mono text-xs uppercase tracking-wider text-zinc-400">
              {{ group.label }}
            </h3>
            <div class="mt-4 flex flex-wrap gap-2">
              @for (item of group.items; track item) {
                <span class="rounded-md border border-zinc-800 bg-zinc-950 px-3 py-1.5 text-sm text-zinc-200">
                  {{ item }}
                </span>
              }
            </div>
          </div>
        }
      </div>
    </section>
  `
})
export class SkillsComponent {
  readonly skillGroups = SKILL_GROUPS;
}
