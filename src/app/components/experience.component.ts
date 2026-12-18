import { Component, signal } from "@angular/core";
import { EXPERIENCE } from "../data/resume.data";

@Component({
  selector: "app-experience",
  standalone: true,
  template: `
    <section id="experience" class="mx-auto max-w-5xl border-t border-zinc-800/80 px-6 py-20">
      <div class="mb-10 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <p class="font-mono text-xs uppercase tracking-widest text-orange-500">01 / Experience</p>
          <h2 class="mt-2 text-2xl font-bold text-zinc-100 sm:text-3xl">Work Experience</h2>
        </div>
        <p class="font-mono text-xs text-zinc-400">
          {{ experience.company }}, {{ experience.location }} · {{ experience.period }}
        </p>
      </div>

      <div class="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 sm:p-8">
        <div class="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800 pb-5">
          <div>
            <h3 class="text-lg font-semibold text-zinc-100">{{ experience.role }}</h3>
            <p class="text-sm text-zinc-400">{{ experience.company }} — {{ experience.location }}</p>
          </div>

          <div class="flex flex-wrap gap-2" role="tablist" aria-label="Experience modules">
            @for (item of experience.projects; track item.title; let i = $index) {
              <button
                type="button"
                (click)="activeTab.set(i)"
                [class]="
                  activeTab() === i
                    ? 'rounded-lg bg-orange-600 px-3.5 py-1.5 text-xs font-semibold text-white'
                    : 'rounded-lg border border-zinc-700 bg-zinc-900 px-3.5 py-1.5 text-xs font-medium text-zinc-400 hover:text-zinc-200'
                "
              >
                {{ item.title }}
              </button>
            }
          </div>
        </div>

        @let current = experience.projects[activeTab()];
        <div class="mt-6">
          <div class="mb-4 flex flex-wrap gap-2">
            @for (tech of current.stack; track tech) {
              <span class="rounded bg-zinc-800/90 px-2.5 py-1 font-mono text-xs text-zinc-300">
                {{ tech }}
              </span>
            }
          </div>

          <ul class="space-y-3 text-sm leading-relaxed text-zinc-300">
            @for (bullet of current.bullets; track bullet) {
              <li class="flex gap-3">
                <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-500"></span>
                <span>{{ bullet }}</span>
              </li>
            }
          </ul>
        </div>
      </div>
    </section>
  `
})
export class ExperienceComponent {
  readonly experience = EXPERIENCE;
  readonly activeTab = signal(0);
}
