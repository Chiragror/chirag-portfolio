import { Component, signal } from "@angular/core";
import { PROFILE } from "../data/resume.data";

@Component({
  selector: "app-navbar",
  standalone: true,
  template: `
    <header class="sticky top-0 z-50 border-b border-zinc-800/80 bg-[#09090b]/85 backdrop-blur-md">
      <div class="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <a href="#top" class="font-mono text-base font-semibold tracking-tight text-zinc-100">
          chirag<span class="text-orange-500">.dev</span>
        </a>

        <nav class="hidden items-center gap-7 text-sm text-zinc-400 md:flex">
          <a href="#experience" class="transition-colors hover:text-zinc-100">Experience</a>
          <a href="#projects" class="transition-colors hover:text-zinc-100">Projects</a>
          <a href="#skills" class="transition-colors hover:text-zinc-100">Skills</a>
          <a href="#education" class="transition-colors hover:text-zinc-100">Education</a>
          <a
            href="#contact"
            class="rounded-lg border border-orange-500/40 bg-orange-500/10 px-3.5 py-1.5 font-medium text-orange-400 transition-colors hover:bg-orange-500 hover:text-zinc-950"
          >
            Contact
          </a>
        </nav>

        <button
          type="button"
          (click)="menuOpen.set(!menuOpen())"
          class="rounded-lg border border-zinc-800 p-2 text-zinc-300 md:hidden"
          aria-label="Toggle navigation"
        >
          <svg class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            @if (menuOpen()) {
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
            } @else {
              <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            }
          </svg>
        </button>
      </div>

      @if (menuOpen()) {
        <nav class="border-t border-zinc-800 bg-[#09090b] px-6 py-4 md:hidden">
          <div class="flex flex-col gap-3 text-sm text-zinc-300">
            <a href="#experience" (click)="menuOpen.set(false)" class="py-1 hover:text-orange-400">Experience</a>
            <a href="#projects" (click)="menuOpen.set(false)" class="py-1 hover:text-orange-400">Projects</a>
            <a href="#skills" (click)="menuOpen.set(false)" class="py-1 hover:text-orange-400">Skills</a>
            <a href="#education" (click)="menuOpen.set(false)" class="py-1 hover:text-orange-400">Education</a>
            <a href="#contact" (click)="menuOpen.set(false)" class="py-1 text-orange-400">Contact ({{ profile.email }})</a>
          </div>
        </nav>
      }
    </header>
  `
})
export class NavbarComponent {
  readonly profile = PROFILE;
  readonly menuOpen = signal(false);
}
