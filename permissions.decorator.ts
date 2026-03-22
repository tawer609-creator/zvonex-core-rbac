import { SetMetadata } from '@nestjs/common';

export enum Action {
  MANAGE = 'manage',
  CREATE = 'create',
  READ = 'read',
  UPDATE = 'update',
  DELETE = 'delete',
}

export enum Subject {
  BILLING = 'Billing',
  PROJECTS = 'Projects',
  CONTACTS = 'Contacts',
  REPORTS = 'Reports',
  USERS = 'Users',
}

export interface RequiredPermission {
  action: Action;
  subject: Subject;
}

export const PERMISSION_KEY = 'permissions';
export const CheckPermissions = (...permissions: RequiredPermission[]) =>
  SetMetadata(PERMISSION_KEY, permissions);