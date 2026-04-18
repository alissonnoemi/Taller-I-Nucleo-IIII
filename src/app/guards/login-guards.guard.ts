import { CanActivateFn } from '@angular/router';

export const loginGuardsGuard: CanActivateFn = (route, state) => {
  return true;
};
