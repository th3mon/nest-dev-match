import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { randomInt } from 'crypto';
import { Observable } from 'rxjs';

@Injectable()
export class ProfilesGuard implements CanActivate {
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    return auth(context.switchToHttp().getRequest());
  }
}

function auth(_request: any): boolean | Promise<boolean> | Observable<boolean> {
  return randomInt(0, 100) >= 50;
}
