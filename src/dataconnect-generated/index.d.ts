import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, MutationRef, MutationPromise } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface CreateGymVisitData {
  gymVisit_insert: GymVisit_Key;
}

export interface CreateGymVisitVariables {
  userId: UUIDString;
  visitDate: DateString;
  durationMinutes: number;
  notes?: string | null;
}

export interface CreateUserData {
  user_insert: User_Key;
}

export interface CreateUserVariables {
  displayName: string;
  email: string;
  passwordHash: string;
  username: string;
}

export interface GetGymVisitsByUserData {
  gymVisits: ({
    id: UUIDString;
    visitDate: DateString;
    durationMinutes: number;
    notes?: string | null;
  } & GymVisit_Key)[];
}

export interface GetGymVisitsByUserVariables {
  userId: UUIDString;
}

export interface GymVisit_Key {
  id: UUIDString;
  __typename?: 'GymVisit_Key';
}

export interface UpdateGymVisitData {
  gymVisit_update?: GymVisit_Key | null;
}

export interface UpdateGymVisitVariables {
  id: UUIDString;
  visitDate?: DateString | null;
  durationMinutes?: number | null;
  notes?: string | null;
}

export interface User_Key {
  id: UUIDString;
  __typename?: 'User_Key';
}

interface CreateUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateUserVariables): MutationRef<CreateUserData, CreateUserVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateUserVariables): MutationRef<CreateUserData, CreateUserVariables>;
  operationName: string;
}
export const createUserRef: CreateUserRef;

export function createUser(vars: CreateUserVariables): MutationPromise<CreateUserData, CreateUserVariables>;
export function createUser(dc: DataConnect, vars: CreateUserVariables): MutationPromise<CreateUserData, CreateUserVariables>;

interface GetGymVisitsByUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetGymVisitsByUserVariables): QueryRef<GetGymVisitsByUserData, GetGymVisitsByUserVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetGymVisitsByUserVariables): QueryRef<GetGymVisitsByUserData, GetGymVisitsByUserVariables>;
  operationName: string;
}
export const getGymVisitsByUserRef: GetGymVisitsByUserRef;

export function getGymVisitsByUser(vars: GetGymVisitsByUserVariables): QueryPromise<GetGymVisitsByUserData, GetGymVisitsByUserVariables>;
export function getGymVisitsByUser(dc: DataConnect, vars: GetGymVisitsByUserVariables): QueryPromise<GetGymVisitsByUserData, GetGymVisitsByUserVariables>;

interface CreateGymVisitRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateGymVisitVariables): MutationRef<CreateGymVisitData, CreateGymVisitVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateGymVisitVariables): MutationRef<CreateGymVisitData, CreateGymVisitVariables>;
  operationName: string;
}
export const createGymVisitRef: CreateGymVisitRef;

export function createGymVisit(vars: CreateGymVisitVariables): MutationPromise<CreateGymVisitData, CreateGymVisitVariables>;
export function createGymVisit(dc: DataConnect, vars: CreateGymVisitVariables): MutationPromise<CreateGymVisitData, CreateGymVisitVariables>;

interface UpdateGymVisitRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateGymVisitVariables): MutationRef<UpdateGymVisitData, UpdateGymVisitVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateGymVisitVariables): MutationRef<UpdateGymVisitData, UpdateGymVisitVariables>;
  operationName: string;
}
export const updateGymVisitRef: UpdateGymVisitRef;

export function updateGymVisit(vars: UpdateGymVisitVariables): MutationPromise<UpdateGymVisitData, UpdateGymVisitVariables>;
export function updateGymVisit(dc: DataConnect, vars: UpdateGymVisitVariables): MutationPromise<UpdateGymVisitData, UpdateGymVisitVariables>;

