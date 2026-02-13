import { Entity, EntityType } from '../types';

const STORAGE_KEYS = {
  customer: 'app_customers',
  supplier: 'app_suppliers',
  user: 'app_user_session',
};

export const getEntities = (type: EntityType): Entity[] => {
  const data = localStorage.getItem(STORAGE_KEYS[type]);
  return data ? JSON.parse(data) : [];
};

export const saveEntity = (type: EntityType, entity: Entity): void => {
  const entities = getEntities(type);
  const existingIndex = entities.findIndex((e) => e.id === entity.id);

  if (existingIndex >= 0) {
    entities[existingIndex] = entity;
  } else {
    entities.push(entity);
  }

  localStorage.setItem(STORAGE_KEYS[type], JSON.stringify(entities));
};

export const deleteEntity = (type: EntityType, id: string): void => {
  const entities = getEntities(type);
  const filtered = entities.filter((e) => e.id !== id);
  localStorage.setItem(STORAGE_KEYS[type], JSON.stringify(filtered));
};

export const saveUserSession = (username: string) => {
  localStorage.setItem(STORAGE_KEYS.user, JSON.stringify({ username, isAuthenticated: true }));
};

export const getUserSession = () => {
  const data = localStorage.getItem(STORAGE_KEYS.user);
  return data ? JSON.parse(data) : null;
};

export const clearUserSession = () => {
  localStorage.removeItem(STORAGE_KEYS.user);
};
