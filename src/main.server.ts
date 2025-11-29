import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { config } from './app/core/configs';

const bootstrap = () => bootstrapApplication(AppComponent, config);

export default bootstrap;
