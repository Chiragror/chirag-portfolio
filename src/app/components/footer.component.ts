import { Component } from "@angular/core";
import { PROFILE } from "../data/resume.data";

@Component({
  selector: "app-footer",
  standalone: true,
  template: `
    <footer class="border-t border-zinc-800/80 py-8">
      <div class="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 text-xs text-zinc-500 sm:flex-row">
        <p>© {{ year }} {{ profile.name }} · Built with Angular, TypeScript &amp; Tailwind CSS</p>
        <div class="flex gap-5">
          <a [href]="profile.github" target="_blank" rel="noopener noreferrer" class="hover:text-zinc-300">
            GitHub
          </a>
          <a [href]="profile.linkedin" target="_blank" rel="noopener noreferrer" class="hover:text-zinc-300">
            LinkedIn
          </a>
          <a [href]="'mailto:' + profile.email" class="hover:text-zinc-300">Email</a>
        </div>
      </div>
    </footer>
  `
})
export class FooterComponent {
  readonly profile = PROFILE;
  readonly year = new Date().getFullYear();
}
