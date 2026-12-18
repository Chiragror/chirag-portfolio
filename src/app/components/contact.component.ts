import { Component, inject, signal } from "@angular/core";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { PROFILE } from "../data/resume.data";

@Component({
  selector: "app-contact",
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <section id="contact" class="mx-auto max-w-5xl border-t border-zinc-800/80 px-6 py-20">
      <p class="font-mono text-xs uppercase tracking-widest text-orange-500">05 / Contact</p>
      <h2 class="mt-2 text-2xl font-bold text-zinc-100 sm:text-3xl">Get in Touch</h2>

      <div class="mt-10 grid gap-10 md:grid-cols-[1fr_1.3fr]">
        <div class="space-y-4">
          <p class="text-sm leading-relaxed text-zinc-400">
            Reach out via email, phone, or the form for software development roles, full-stack
            projects, or automation work.
          </p>

          <div class="space-y-3 pt-2 text-sm">
            <div class="flex flex-wrap items-center gap-2">
              <a
                [href]="'mailto:' + profile.email"
                class="font-mono text-zinc-200 underline decoration-zinc-700 underline-offset-4 hover:text-orange-400"
              >
                {{ profile.email }}
              </a>
              <button
                type="button"
                (click)="copyEmail()"
                class="rounded border border-zinc-700 px-2 py-0.5 font-mono text-xs text-zinc-400 hover:border-orange-500 hover:text-orange-400"
              >
                {{ copied() ? "Copied" : "Copy" }}
              </button>
            </div>

            <div>
              <a
                [href]="'tel:' + profile.phone"
                class="font-mono text-zinc-300 hover:text-orange-400"
              >
                {{ profile.phone }}
              </a>
            </div>

            <div class="flex gap-4 pt-2 text-zinc-400">
              <a [href]="profile.github" target="_blank" rel="noopener noreferrer" class="hover:text-zinc-100">
                GitHub
              </a>
              <a [href]="profile.linkedin" target="_blank" rel="noopener noreferrer" class="hover:text-zinc-100">
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        <form
          [formGroup]="contactForm"
          (ngSubmit)="onSubmit()"
          class="space-y-4 rounded-xl border border-zinc-800 bg-zinc-900/50 p-6"
        >
          <div class="grid gap-4 sm:grid-cols-2">
            <div>
              <label for="name" class="mb-1.5 block text-xs font-medium text-zinc-400">Name</label>
              <input
                id="name"
                type="text"
                formControlName="name"
                placeholder="Your name"
                class="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 outline-none focus:border-orange-500"
              />
            </div>
            <div>
              <label for="email" class="mb-1.5 block text-xs font-medium text-zinc-400">Email</label>
              <input
                id="email"
                type="email"
                formControlName="email"
                placeholder="you@example.com"
                class="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 outline-none focus:border-orange-500"
              />
            </div>
          </div>

          <div>
            <label for="subject" class="mb-1.5 block text-xs font-medium text-zinc-400">Subject</label>
            <input
              id="subject"
              type="text"
              formControlName="subject"
              placeholder="Project or role inquiry"
              class="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 outline-none focus:border-orange-500"
            />
          </div>

          <div>
            <label for="message" class="mb-1.5 block text-xs font-medium text-zinc-400">Message</label>
            <textarea
              id="message"
              rows="4"
              formControlName="message"
              placeholder="Write your message..."
              class="w-full resize-none rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 outline-none focus:border-orange-500"
            ></textarea>
          </div>

          <div class="flex flex-wrap items-center justify-between gap-3">
            <button
              type="submit"
              class="rounded-lg bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-orange-500"
            >
              Send Message
            </button>
            @if (statusMessage()) {
              <p class="text-xs text-orange-400">{{ statusMessage() }}</p>
            }
          </div>
        </form>
      </div>
    </section>
  `
})
export class ContactComponent {
  private readonly fb = inject(FormBuilder);

  readonly profile = PROFILE;
  readonly copied = signal(false);
  readonly statusMessage = signal("");

  readonly contactForm = this.fb.nonNullable.group({
    name: ["", Validators.required],
    email: ["", [Validators.required, Validators.email]],
    subject: ["", Validators.required],
    message: ["", Validators.required]
  });

  async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.profile.email);
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 2000);
    } catch {
      this.copied.set(false);
    }
  }

  onSubmit(): void {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      this.statusMessage.set("Please fill out all fields with a valid email.");
      return;
    }

    const { name, email, subject, message } = this.contactForm.getRawValue();
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    window.location.href = `mailto:${encodeURIComponent(this.profile.email)}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    this.statusMessage.set(`Prepared email draft for ${this.profile.email}.`);
    this.contactForm.reset();
  }
}
