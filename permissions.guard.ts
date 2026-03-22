import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { PERMISSION_KEY, RequiredPermission } from '../decorators/permissions.decorator';

@Injectable()
export class PermissionsGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    // 1. Получаем требуемые права из метаданных (которые мы задали через @CheckPermissions)
    const requiredPermissions = this.reflector.getAllAndOverride<RequiredPermission[]>(
      PERMISSION_KEY,
      [context.getHandler(), context.getClass()],
    );

    // Если прав не требуется — пускаем
    if (!requiredPermissions) return true;

    const { user } = context.switchToHttp().getRequest();

    // 2. Проверяем, есть ли у пользователя в объекте (например, из JWT) нужные разрешения
    const hasPermission = requiredPermissions.every((permission) =>
      user?.permissions?.some(
        (p: any) => p.action === permission.action && p.subject === permission.subject,
      ),
    );

    if (!hasPermission) {
      throw new ForbiddenException('У вас недостаточно прав для выполнения этого действия');
    }

    return true;
  }
}