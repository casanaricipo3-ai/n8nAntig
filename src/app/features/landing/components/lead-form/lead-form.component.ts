import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { LeadService } from '../../../../core/services/lead.service';
import { Lead } from '../../../../core/models/lead.model';

@Component({
  selector: 'app-lead-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="w-full max-w-md bg-slate-800/50 backdrop-blur-sm border border-white/10 rounded-2xl p-8 shadow-2xl relative overflow-hidden group">
      <!-- Glow effect -->
      <div class="absolute -top-20 -right-20 w-40 h-40 bg-neon-500/10 rounded-full blur-3xl pointer-events-none group-hover:bg-neon-500/20 transition-all duration-700"></div>
      
      <div class="relative z-10">
        <h3 class="text-2xl font-bold text-white mb-2">Empezar Ahora</h3>
        <p class="text-slate-400 text-sm mb-6">Completá el formulario para ver la velocidad en acción.</p>

        @if (leadService.success()) {
          <div class="bg-neon-500/10 border border-neon-500/20 rounded-xl p-6 text-center animate-in fade-in zoom-in duration-300">
            <div class="w-12 h-12 bg-neon-500 rounded-full flex items-center justify-center mx-auto mb-3 shadow-lg shadow-neon-500/30">
              <svg class="w-6 h-6 text-slate-900" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path></svg>
            </div>
            <h4 class="text-lg font-bold text-white mb-1">¡Listo!</h4>
            <p class="text-slate-300 text-sm">
              Si pediste contacto rápido, te escribimos en minutos.
            </p>
            <button (click)="leadService.reset(); form.reset()" class="mt-4 text-neon-400 text-sm font-medium hover:text-neon-300 underline">
              Enviar otro test
            </button>
          </div>
        } @else {
          <form [formGroup]="form" (ngSubmit)="onSubmit()" class="space-y-4">
            <!-- Name -->
            <div class="space-y-1">
              <label class="text-xs font-semibold text-slate-300 uppercase tracking-wider ml-1">Nombre Completo</label>
              <input formControlName="full_name" type="text"  
                class="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-neon-500 focus:ring-1 focus:ring-neon-500 transition-all font-medium"
                placeholder="Juan Pérez">
            </div>

            <!-- Email -->
            <div class="space-y-1">
              <label class="text-xs font-semibold text-slate-300 uppercase tracking-wider ml-1">Email Corporativo</label>
              <input formControlName="email" type="email" 
                class="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-neon-500 focus:ring-1 focus:ring-neon-500 transition-all font-medium"
                placeholder="juan@empresa.com">
            </div>

            <!-- Telegram / Phone -->
            <div class="space-y-1">
              <label class="text-xs font-semibold text-slate-300 uppercase tracking-wider ml-1">Teléfono / @usuario de Telegram</label>
              <input formControlName="telegramUsername" type="text" 
                class="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-neon-500 focus:ring-1 focus:ring-neon-500 transition-all font-medium"
                placeholder="Tu @usuario de Telegram (opcional)">
            </div>

            <!-- Company & Team Size Grid -->
            <div class="grid grid-cols-2 gap-4">
              <div class="space-y-1">
                <label class="text-xs font-semibold text-slate-300 uppercase tracking-wider ml-1">Empresa</label>
                <input formControlName="company" type="text" 
                  class="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-neon-500 focus:ring-1 focus:ring-neon-500 transition-all font-medium"
                  placeholder="Tu Empresa">
              </div>
              <div class="space-y-1">
                <label class="text-xs font-semibold text-slate-300 uppercase tracking-wider ml-1">Tamaño Equipo</label>
                <select formControlName="teamSize"
                  class="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-neon-500 focus:ring-1 focus:ring-neon-500 transition-all font-medium appearance-none">
                  <option value="" disabled selected>Seleccionar...</option>
                  <option value="1-10">1-10</option>
                  <option value="10-50">10-50</option>
                  <option value="50-200">50-200</option>
                  <option value="200+">200+</option>
                </select>
              </div>
            </div>

            <!-- Problem -->
            <div class="space-y-1">
              <label class="text-xs font-semibold text-slate-300 uppercase tracking-wider ml-1">¿Qué desafío tenés?</label>
              <textarea formControlName="problem" rows="3"
                class="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-neon-500 focus:ring-1 focus:ring-neon-500 transition-all font-medium resize-none"
                placeholder="Describí brevemente qué querés resolver..."></textarea>
            </div>

            <!-- Contact Now Checkbox -->
            <div class="flex items-center gap-3 p-3 bg-neon-500/5 border border-neon-500/20 rounded-lg">
              <div class="relative flex items-center">
                <input type="checkbox" formControlName="contactNow" id="contactNow"
                  class="peer h-5 w-5 cursor-pointer appearance-none rounded border border-slate-600 bg-slate-900 transition-all checked:border-neon-500 checked:bg-neon-500 hover:border-neon-400">
                <svg class="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 pointer-events-none opacity-0 peer-checked:opacity-100 text-slate-900" 
                  xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </div>
              <label for="contactNow" class="text-sm text-slate-300 cursor-pointer select-none">
                Quiero que alguien me contacte en <span class="text-neon-400 font-semibold">30 mins</span>
              </label>
            </div>

            @if (leadService.error()) {
              <div class="p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm">
                {{ leadService.error() }}
              </div>
            }

            <button type="submit" [disabled]="form.invalid || leadService.isLoading()"
              class="w-full relative group overflow-hidden bg-white text-slate-900 font-bold py-4 rounded-xl transition-all hover:bg-neon-400 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_30px_rgba(74,222,128,0.4)]">
              <span class="relative z-10 flex items-center justify-center gap-2">
                @if (leadService.isLoading()) {
                  <svg class="animate-spin h-5 w-5 text-slate-900" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Procesando...
                } @else {
                  Empezar Gratis
                  <svg class="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                }
              </span>
            </button>
          </form>
        }
      </div>
    </div>
  `
})
export class LeadFormComponent {
  leadService = inject(LeadService);
  fb = inject(FormBuilder);

  form: FormGroup = this.fb.group({
    full_name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    telegramUsername: [''],
    company: ['', Validators.required],
    teamSize: ['', Validators.required],
    problem: ['', [Validators.required, Validators.minLength(10)]],
    contactNow: [false]
  });

  onSubmit() {
    if (this.form.valid) {
      const leadData: Lead = this.form.value;
      this.leadService.submitLead(leadData).subscribe();
    } else {
      this.form.markAllAsTouched();
    }
  }
}
