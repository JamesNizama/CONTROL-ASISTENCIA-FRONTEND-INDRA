import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';
import { Router } from '@angular/router';
import { CookieService } from 'ngx-cookie-service';

import { sessionGuard } from './session.guard';

describe('sessionGuard', () => {

  let cookieSpy: jasmine.SpyObj<CookieService>;
  let routerSpy: jasmine.SpyObj<Router>;

  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => sessionGuard(...guardParameters));

  beforeEach(() => {
    cookieSpy = jasmine.createSpyObj('CookieService', ['check']);
    routerSpy = jasmine.createSpyObj('Router', ['navigate']);
    
    TestBed.configureTestingModule({
      providers: [
        { provide: CookieService, useValue: cookieSpy },
        { provide: Router, useValue: routerSpy }
      ]
    });
  });

 it('should allow access when token exists', () => {
    cookieSpy.check.and.returnValue(true);

    const result = executeGuard(null as any, null as any);

    expect(result).toBeTrue();
    expect(routerSpy.navigate).not.toHaveBeenCalled();
  });

  it('should deny access and redirect when token does NOT exist', () => {
    cookieSpy.check.and.returnValue(false);

    const result = executeGuard(null as any, null as any);

    expect(result).toBeFalse();
    expect(routerSpy.navigate).toHaveBeenCalledWith(['/', 'auth']);
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
  
});
