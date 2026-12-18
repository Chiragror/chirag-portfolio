import { Component } from "@angular/core";
import { NavbarComponent } from "./components/navbar.component";
import { HeroComponent } from "./components/hero.component";
import { ExperienceComponent } from "./components/experience.component";
import { ProjectsComponent } from "./components/projects.component";
import { SkillsComponent } from "./components/skills.component";
import { EducationComponent } from "./components/education.component";
import { ContactComponent } from "./components/contact.component";
import { FooterComponent } from "./components/footer.component";

@Component({
  selector: "app-root",
  standalone: true,
  imports: [
    NavbarComponent,
    HeroComponent,
    ExperienceComponent,
    ProjectsComponent,
    SkillsComponent,
    EducationComponent,
    ContactComponent,
    FooterComponent
  ],
  template: `
    <div class="min-h-screen">
      <app-navbar />
      <main>
        <app-hero />
        <app-experience />
        <app-projects />
        <app-skills />
        <app-education />
        <app-contact />
      </main>
      <app-footer />
    </div>
  `
})
export class AppComponent {}
