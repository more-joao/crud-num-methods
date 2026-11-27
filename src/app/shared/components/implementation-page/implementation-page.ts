import { Component, inject, signal } from '@angular/core';
import { NumMethodService } from '../../services/num-method-service';
import { ImplementationsService } from '../../services/implementations-service';
import { DbService } from '../../services/db-service';
import { ActivatedRoute, Router } from '@angular/router';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Implementation } from '../../models/implementation';
import { MethodsPage } from '../methods-page/methods-page';
import { NumMethodModel } from '../../models/num-method-model';

@Component({
  selector: 'app-implementation-page',
  imports: [],
  templateUrl: './implementation-page.html',
  styleUrl: './implementation-page.css',
})

export class ImplementationPage {
  implementationsService = inject(ImplementationsService);
  methodsService = inject(MethodsPage);
  private route = inject(ActivatedRoute);

  viewedId = Number(this.route.snapshot.paramMap.get('id'));
  
  beingViewed = signal<Implementation | undefined>(undefined);
  implementedMethod = signal<NumMethodModel | undefined>(undefined);

  constructor() {
    this.implementationsService.getImplementation(this.viewedId).then(i => this.beingViewed.set(i!));
    this.methodsService.getNumMethod(this.beingViewed.methodId)
  }

}
