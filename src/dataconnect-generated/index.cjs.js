const { queryRef, executeQuery, mutationRef, executeMutation, validateArgs } = require('firebase/data-connect');

const connectorConfig = {
  connector: 'example',
  service: 'gymrat',
  location: 'us-east4'
};
exports.connectorConfig = connectorConfig;

const createUserRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateUser', inputVars);
}
createUserRef.operationName = 'CreateUser';
exports.createUserRef = createUserRef;

exports.createUser = function createUser(dcOrVars, vars) {
  return executeMutation(createUserRef(dcOrVars, vars));
};

const getGymVisitsByUserRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetGymVisitsByUser', inputVars);
}
getGymVisitsByUserRef.operationName = 'GetGymVisitsByUser';
exports.getGymVisitsByUserRef = getGymVisitsByUserRef;

exports.getGymVisitsByUser = function getGymVisitsByUser(dcOrVars, vars) {
  return executeQuery(getGymVisitsByUserRef(dcOrVars, vars));
};

const createGymVisitRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateGymVisit', inputVars);
}
createGymVisitRef.operationName = 'CreateGymVisit';
exports.createGymVisitRef = createGymVisitRef;

exports.createGymVisit = function createGymVisit(dcOrVars, vars) {
  return executeMutation(createGymVisitRef(dcOrVars, vars));
};

const updateGymVisitRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateGymVisit', inputVars);
}
updateGymVisitRef.operationName = 'UpdateGymVisit';
exports.updateGymVisitRef = updateGymVisitRef;

exports.updateGymVisit = function updateGymVisit(dcOrVars, vars) {
  return executeMutation(updateGymVisitRef(dcOrVars, vars));
};
