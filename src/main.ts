import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppSelectorColor } from './app/app';

bootstrapApplication(AppSelectorColor, appConfig)
  .catch((err) => console.error(err));
