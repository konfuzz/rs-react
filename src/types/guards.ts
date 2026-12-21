import type {
  ApiInfo,
  Character,
  CharacterGender,
  CharactersResponse,
  CharacterStatus,
  LocationRef,
} from './types';

function isRecord(data: unknown): data is Record<string, unknown> {
  return typeof data === 'object' && data !== null;
}

function isNullableString(value: unknown): value is string | null {
  return typeof value === 'string' || value === null;
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string');
}

function isLocationRef(data: unknown): data is LocationRef {
  if (!isRecord(data)) return false;
  return typeof data.name === 'string' && typeof data.url === 'string';
}

function isCharacterStatus(value: unknown): value is CharacterStatus {
  return value === 'Alive' || value === 'Dead' || value === 'unknown';
}

function isCharacterGender(value: unknown): value is CharacterGender {
  return value === 'Female' || value === 'Male' || value === 'Genderless' || value === 'unknown';
}

function isApiInfo(data: unknown): data is ApiInfo {
  if (!isRecord(data)) return false;
  return (
    typeof data.count === 'number' &&
    typeof data.pages === 'number' &&
    isNullableString(data.next) &&
    isNullableString(data.prev)
  );
}

export function isCharacter(data: unknown): data is Character {
  if (!isRecord(data)) return false;
  return (
    typeof data.id === 'number' &&
    typeof data.name === 'string' &&
    isCharacterStatus(data.status) &&
    typeof data.species === 'string' &&
    typeof data.type === 'string' &&
    isCharacterGender(data.gender) &&
    isLocationRef(data.origin) &&
    isLocationRef(data.location) &&
    typeof data.image === 'string' &&
    isStringArray(data.episode) &&
    typeof data.url === 'string' &&
    typeof data.created === 'string'
  );
}

export function isCharactersResponse(data: unknown): data is CharactersResponse {
  if (!isRecord(data)) return false;
  return isApiInfo(data.info) && Array.isArray(data.results) && data.results.every(isCharacter);
}
