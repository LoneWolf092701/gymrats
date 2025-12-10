import { CreateUserData, CreateUserVariables, GetGymVisitsByUserData, GetGymVisitsByUserVariables, CreateGymVisitData, CreateGymVisitVariables, UpdateGymVisitData, UpdateGymVisitVariables } from '../';
import { UseDataConnectQueryResult, useDataConnectQueryOptions, UseDataConnectMutationResult, useDataConnectMutationOptions} from '@tanstack-query-firebase/react/data-connect';
import { UseQueryResult, UseMutationResult} from '@tanstack/react-query';
import { DataConnect } from 'firebase/data-connect';
import { FirebaseError } from 'firebase/app';


export function useCreateUser(options?: useDataConnectMutationOptions<CreateUserData, FirebaseError, CreateUserVariables>): UseDataConnectMutationResult<CreateUserData, CreateUserVariables>;
export function useCreateUser(dc: DataConnect, options?: useDataConnectMutationOptions<CreateUserData, FirebaseError, CreateUserVariables>): UseDataConnectMutationResult<CreateUserData, CreateUserVariables>;

export function useGetGymVisitsByUser(vars: GetGymVisitsByUserVariables, options?: useDataConnectQueryOptions<GetGymVisitsByUserData>): UseDataConnectQueryResult<GetGymVisitsByUserData, GetGymVisitsByUserVariables>;
export function useGetGymVisitsByUser(dc: DataConnect, vars: GetGymVisitsByUserVariables, options?: useDataConnectQueryOptions<GetGymVisitsByUserData>): UseDataConnectQueryResult<GetGymVisitsByUserData, GetGymVisitsByUserVariables>;

export function useCreateGymVisit(options?: useDataConnectMutationOptions<CreateGymVisitData, FirebaseError, CreateGymVisitVariables>): UseDataConnectMutationResult<CreateGymVisitData, CreateGymVisitVariables>;
export function useCreateGymVisit(dc: DataConnect, options?: useDataConnectMutationOptions<CreateGymVisitData, FirebaseError, CreateGymVisitVariables>): UseDataConnectMutationResult<CreateGymVisitData, CreateGymVisitVariables>;

export function useUpdateGymVisit(options?: useDataConnectMutationOptions<UpdateGymVisitData, FirebaseError, UpdateGymVisitVariables>): UseDataConnectMutationResult<UpdateGymVisitData, UpdateGymVisitVariables>;
export function useUpdateGymVisit(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateGymVisitData, FirebaseError, UpdateGymVisitVariables>): UseDataConnectMutationResult<UpdateGymVisitData, UpdateGymVisitVariables>;
