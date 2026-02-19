import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header class="fixed top-0 w-full z-50 transition-all duration-300 bg-slate-900/80 backdrop-blur-md border-b border-white/5">
      <div class="container mx-auto px-6 h-16 flex items-center justify-between">
        <div class="flex items-center gap-2">
          <div class="w-8 h-8 rounded-lg bg-gradient-to-br from-neon-400 to-cyan-400 flex items-center justify-center">
            <span class="text-slate-900 font-bold text-lg">L</span>
          </div>
          <span class="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
            LeadPing
          </span>
        </div>
        <nav class="hidden md:flex items-center gap-6 text-sm font-medium text-slate-400">
          <a href="#" class="hover:text-neon-400 transition-colors">Características</a>
          <a href="#" class="hover:text-neon-400 transition-colors">Precios</a>
          <a href="#" class="hover:text-neon-400 transition-colors">Nosotros</a>
        </nav>
        <button class="px-4 py-2 rounded-full text-xs font-semibold bg-white/5 hover:bg-white/10 border border-white/10 transition-all text-white">
          Ingresar
        </button>
      </div>
    </header>
  `
})
export class HeaderComponent { }
