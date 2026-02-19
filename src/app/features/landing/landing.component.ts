import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from './components/header/header.component';
import { LeadFormComponent } from './components/lead-form/lead-form.component';
import { StatsComponent } from './components/stats/stats.component';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule, HeaderComponent, LeadFormComponent, StatsComponent],
  template: `
    <div class="min-h-screen bg-slate-900 text-white selection:bg-neon-500/30 selection:text-neon-200 overflow-x-hidden">
      <app-header />
      
      <main class="relative pt-32 pb-20 lg:pt-48 lg:pb-32 container mx-auto px-6">
        <!-- Background Gradients -->
        <div class="absolute top-0 left-1/2 -translate-x-1/2 w-screen h-[500px] bg-gradient-to-b from-cyan-900/20 to-slate-900 pointer-events-none"></div>
        <div class="absolute top-20 right-0 w-[500px] h-[500px] bg-neon-500/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div class="absolute bottom-0 left-0 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none"></div>

        <div class="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center relative z-10">
          
          <!-- Left Content: Value Prop -->
          <div class="space-y-8 text-center lg:text-left">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/50 border border-slate-700 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <span class="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
              Nuevo Motor de Speed-to-Lead
            </div>
            
            <h1 class="text-5xl lg:text-7xl font-bold leading-tight tracking-tight">
              Respondé a tus consultas <br>
              <span class="text-transparent bg-clip-text bg-gradient-to-r from-neon-400 to-cyan-400">antes que tu competencia</span>
            </h1>
            
            <p class="text-xl text-slate-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Dejá de perder clientes por demoras. LeadPing conecta tus clientes potenciales más interesados con tu equipo de ventas al instante vía n8n y Telegram.
            </p>

            <!-- Stats Section -->
            <app-stats />
            
            <div class="pt-8 flex flex-wrap gap-4 text-slate-500 text-sm font-medium justify-center lg:justify-start">
               <span>¿Necesitás integración a medida?</span>
               <span class="text-slate-700">•</span>
               <span>Compatible con</span>
               <div class="flex gap-3 items-center grayscale opacity-70">
                 <!-- Simple text for logos to keep it clean/fast without external SVGs if not available -->
                 <span class="font-bold">HubSpot</span>
                 <span class="font-bold">Salesforce</span>
                 <span class="font-bold">Slack</span>
               </div>
            </div>
          </div>

          <!-- Right Content: Form -->
          <div class="flex justify-center lg:justify-end">
            <app-lead-form />
          </div>

        </div>
      </main>
    </div>
  `
})
export class LandingComponent { }
