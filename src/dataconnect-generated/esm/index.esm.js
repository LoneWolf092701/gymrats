import { queryRef, executeQuery, mutationRef, executeMutation, validateArgs } from 'firebase/data-connect';

export const connectorConfig = {
  connector: 'example',
  service: 'gymrat',
  location: 'us-east4'
};

export const createUserRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateUser', inputVars);
}
createUserRef.operationName = 'CreateUser';

export function createUser(dcOrVars, vars) {
  return executeMutation(createUserRef(dcOrVars, vars));
}

export const getGymVisitsByUserRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetGymVisitsByUser', inputVars);
}
getGymVisitsByUserRef.operationName = 'GetGymVisitsByUser';

export function getGymVisitsByUser(dcOrVars, vars) {
  return executeQuery(getGymVisitsByUserRef(dcOrVars, vars));
}

export const createGymVisitRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateGymVisit', inputVars);
}
createGymVisitRef.operationName = 'CreateGymVisit';

export function createGymVisit(dcOrVars, vars) {
  return executeMutation(createGymVisitRef(dcOrVars, vars));
}

export const updateGymVisitRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateGymVisit', inputVars);
}
updateGymVisitRef.operationName = 'UpdateGymVisit';

export function updateGymVisit(dcOrVars, vars) {
  return executeMutation(updateGymVisitRef(dcOrVars, vars));
}

