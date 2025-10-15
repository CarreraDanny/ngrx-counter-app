import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { importProvidersFrom } from '@angular/core';
import { StoreModule } from '@ngrx/store';
import { counterReducer } from './app/store/reducer';

bootstrapApplication(App, {
  providers: [
    importProvidersFrom(
      StoreModule.forRoot({ counter: counterReducer })
    )
  ]
});
