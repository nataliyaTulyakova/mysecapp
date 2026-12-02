import { Routes } from '@angular/router';
import { CompanyName } from './company-name/company-name';
import { Contacts } from './contacts/contacts';
import { Archive } from './archive/archive';

export const routes: Routes = [
  { path: '', redirectTo: 'company_info', pathMatch: 'full' },
  { path: 'company_info', component: CompanyName },
  { path: 'contacts', component: Contacts },
  { path: 'archive', component: Archive }
];