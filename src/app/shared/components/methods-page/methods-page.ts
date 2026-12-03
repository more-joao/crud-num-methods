import { Component, effect, inject, signal } from '@angular/core';
import { NumMethodService } from '../../services/num-method-service';
import { ActivatedRoute } from '@angular/router';
import { NumMethodModel } from '../../models/num-method-model';
import { KatexPipe } from '../../../katex-pipe';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Component({
  selector: 'app-methods-page',
  imports: [],
  templateUrl: './methods-page.html',
  styleUrl: './methods-page.css',
})
export class MethodsPage {
  methodsService = inject(NumMethodService);
  private route = inject(ActivatedRoute);
  private sanitizer = inject(DomSanitizer);

  viewedId = Number(this.route.snapshot.paramMap.get('id'));
  beingViewed = signal<NumMethodModel | undefined>(undefined);
  existingImplementations = this.methodsService.implementationsService.implementations().filter(imp => imp.methodId === this.viewedId)

  getTotalLinesOfCode() {
    let total = 0;
    for (let i=0;i<this.existingImplementations.length;i++) {
      total += Number(this.existingImplementations[i].numLines);
    }
    return total
  }

  constructor() {
    // effect definition from angular docs: "Registers an "effect" that will be scheduled & executed whenever the signals that it reads changes."
    effect(() => {
      this.methodsService.getNumMethod(this.viewedId).then(i => {
        if (!i) return;
          this.beingViewed.set(i);
        });
      });
  }
  
  renderKatex(text: string | null | undefined): SafeHtml {
    if (!text) return '';
    
    const pipe = new KatexPipe();
    const html = pipe.transform(text);
    
    return this.sanitizer.bypassSecurityTrustHtml(html);
  }
}
