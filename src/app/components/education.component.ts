import { Component } from "@angular/core";
import { CERTIFICATIONS, EDUCATION } from "../data/resume.data";

@Component({
  selector: "app-education",
  standalone: true,
  template: `
    <section id="education" class="mx-auto max-w-5xl border-t border-zinc-800/80 px-6 py-20">
      <p class="font-mono text-xs uppercase tracking-widest text-orange-500">04 / Background</p>
      <h2 class="mt-2 text-2xl font-bold text-zinc-100 sm:text-3xl">
        Education &amp; Certifications
      </h2>

      <div class="mt-10 grid gap-6 md:grid-cols-2">
        @for (edu of education; track edu.institution) {
          <div class="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
            <div class="flex flex-wrap items-baseline justify-between gap-2">
              <h3 class="text-base font-semibold text-zinc-100">{{ edu.institution }}</h3>
              <span class="font-mono text-xs text-orange-400">{{ edu.period }}</span>
            </div>
            <p class="mt-1 text-sm text-zinc-300">{{ edu.degree }}</p>
            <p class="mt-2 font-mono text-xs text-zinc-400">{{ edu.location }} · {{ edu.score }}</p>

            @if (edu.coursework?.length) {
              <div class="mt-4 flex flex-wrap gap-1.5 border-t border-zinc-800/80 pt-4">
                @for (course of edu.coursework; track course) {
                  <span class="rounded bg-zinc-800/80 px-2 py-0.5 text-xs text-zinc-400">
                    {{ course }}
                  </span>
                }
              </div>
            }
          </div>
        }
      </div>

      <div class="mt-6 grid gap-4 sm:grid-cols-3">
        @for (cert of certifications; track cert.title) {
          <div class="rounded-xl border border-zinc-800 bg-zinc-900/40 p-5">
            <p class="text-sm font-medium text-zinc-100">{{ cert.title }}</p>
            <p class="mt-1 font-mono text-xs text-zinc-400">{{ cert.issuer }}</p>
          </div>
        }
      </div>
    </section>
  `
})
export class EducationComponent {
  readonly education = EDUCATION;
  readonly certifications = CERTIFICATIONS;
}
