import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app'; //  Linha corrigida

bootstrapApplication(AppComponent, appConfig) //  Nome corrigido aqui também
  .catch((err) => console.error(err));