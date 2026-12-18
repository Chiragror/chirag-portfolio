import { Component } from "@angular/core";
import { PROFILE } from "../data/resume.data";

@Component({
  selector: "app-hero",
  standalone: true,
  template: `
    <section id="top" class="mx-auto max-w-5xl px-6 pb-20 pt-16 md:pt-24">
      <div class="grid items-center gap-12 md:grid-cols-[1fr_280px]">
        <div>
          <p class="font-mono text-sm text-orange-400">
            {{ profile.role }} · {{ profile.company }}
          </p>
          <h1 class="mt-3 text-4xl font-bold tracking-tight text-zinc-100 sm:text-5xl">
            {{ profile.name }}
          </h1>
          <p class="mt-5 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            {{ profile.bio }}
          </p>

          <div class="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              class="rounded-lg bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-orange-500"
            >
              View Projects
            </a>
            <a
              href="#contact"
              class="rounded-lg border border-zinc-700 bg-zinc-900 px-5 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-500 hover:text-white"
            >
              Get in Touch
            </a>
          </div>

          <div class="mt-8 flex flex-wrap items-center gap-5 text-sm text-zinc-400">
            <a
              [href]="profile.github"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 transition-colors hover:text-zinc-100"
            >
              <svg class="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                <path
                  d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.11.78-.25.78-.55v-2.16c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.8 1.19 1.83 1.19 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.79.55A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"
                />
              </svg>
              GitHub
            </a>
            <a
              [href]="profile.linkedin"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 transition-colors hover:text-zinc-100"
            >
              <svg class="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                <path
                  d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z"
                />
              </svg>
              LinkedIn
            </a>
            <a
              [href]="'mailto:' + profile.email"
              class="inline-flex items-center gap-2 transition-colors hover:text-zinc-100"
            >
              <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M3 8l9 6 9-6M5 19h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2Z" />
              </svg>
              {{ profile.email }}
            </a>
          </div>
        </div>

        <div class="relative mx-auto flex h-72 w-60 items-end justify-center sm:h-80 sm:w-[272px]">
          <div
            class="absolute bottom-0 h-60 w-60 rounded-full bg-zinc-800/80 ring-1 ring-zinc-700/40 sm:h-[272px] sm:w-[272px]"
            aria-hidden="true"
          ></div>
          <div class="relative flex h-72 w-60 items-end justify-center overflow-hidden rounded-b-full sm:h-80 sm:w-[272px]">
            <img
              [src]="profile.photoUrl"
              [alt]="profile.name"
              class="h-72 w-72 max-w-none object-contain object-bottom sm:h-80 sm:w-80"
            />
          </div>
        </div>
      </div>
    </section>
  `
})
export class HeroComponent {
  readonly profile = PROFILE;
}
