import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-stats',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="mt-12 space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
      
      <div class="flex items-center gap-4 mb-6">
        <h2 class="text-xl font-bold text-white">¿Por qué importa la velocidad?</h2>
        <div class="h-px flex-1 bg-gradient-to-r from-slate-700 to-transparent"></div>
      </div>

      <div class="grid sm:grid-cols-2 gap-6">
        <!-- Block 1: LATAM Messaging -->
        <div class="p-5 rounded-2xl bg-slate-800/40 border border-slate-700/50 backdrop-blur-sm hover:bg-slate-800/60 transition-colors group">
          <div class="mb-3 flex items-start justify-between">
            <span class="text-3xl font-bold text-neon-400">93%</span>
            <span class="p-2 rounded-lg bg-neon-500/10 text-neon-400 group-hover:scale-110 transition-transform">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path></svg>
            </span>
          </div>
          <h3 class="font-semibold text-white mb-2">Mensajería en LATAM</h3>
          <p class="text-sm text-slate-400 leading-relaxed">
            El 93% en Argentina usa WhatsApp. LATAM lidera la adopción mundial. El 80% prefiere mensajes a emails.
          </p>
        </div>

        <!-- Block 2: Speed Cost -->
        <div class="p-5 rounded-2xl bg-slate-800/40 border border-slate-700/50 backdrop-blur-sm hover:bg-slate-800/60 transition-colors group">
          <div class="mb-3 flex items-start justify-between">
            <span class="text-3xl font-bold text-cyan-400">9x</span>
            <span class="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 group-hover:scale-110 transition-transform">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
            </span>
          </div>
          <h3 class="font-semibold text-white mb-2">Impacto en Conversión</h3>
          <p class="text-sm text-slate-400 leading-relaxed">
            Responder en 5 mins multiplica x9 la conversión. <br>
            <span class="text-red-400 text-xs mt-1 block">+30 mins = -80% probabilidad.</span>
          </p>
        </div>
      </div>

    </div>
  `
})
export class StatsComponent { }
