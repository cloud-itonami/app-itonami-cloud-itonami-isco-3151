import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-3151 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objVessel = defineObject({
  apiName: "Vessel",
  displayName: "Vessel",
  pluralDisplayName: "Vessels",
  description: "A registered ship under engineering coordination, identified by IMO number and vessel name.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    imoNumber: str(),
    vesselName: str(),
    grossTonnage: dbl(),
    flagState: str(),
    commissionDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaintenanceSchedule = defineObject({
  apiName: "MaintenanceSchedule",
  displayName: "Maintenance Schedule",
  pluralDisplayName: "Maintenance Schedules",
  description: "A planned or completed maintenance cycle for a vessel's engineering systems.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scheduleType: str(),
    plannedStart: ts(),
    plannedEnd: ts(),
    isCompleted: bool(),
    estimatedHours: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEngineParameterLog = defineObject({
  apiName: "EngineParameterLog",
  displayName: "Engine Parameter Log",
  pluralDisplayName: "Engine Parameter Logs",
  description: "A telemetry record capturing engine room parameters at a given point in time.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    rpm: dbl(),
    exhaustTemperature: dbl(),
    fuelConsumptionRate: dbl(),
    lubricatingOilPressure: dbl(),
    loggedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMechanicalFault = defineObject({
  apiName: "MechanicalFault",
  displayName: "Mechanical Fault",
  pluralDisplayName: "Mechanical Faults",
  description: "A detected or reported mechanical fault requiring escalation and resolution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    faultCode: str(),
    severity: str(),
    detectedAt: ts(),
    isResolved: bool(),
    affectedSystem: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFuelLogisticsOrder = defineObject({
  apiName: "FuelLogisticsOrder",
  displayName: "Fuel Logistics Order",
  pluralDisplayName: "Fuel Logistics Orders",
  description: "A bunkering or fuel supply order coordinated for a vessel's engineering needs.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fuelType: str(),
    quantityLitres: dbl(),
    portOfDelivery: str(),
    orderedAt: ts(),
    isDelivered: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEngineeringGovernorDecision = defineObject({
  apiName: "EngineeringGovernorDecision",
  displayName: "Engineering Governor Decision",
  pluralDisplayName: "Engineering Governor Decisions",
  description: "A governor-gated decision record for engineering actions requiring approval or hold.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionOutcome: str(),
    governorRuleId: str(),
    decidedAt: ts(),
    requiresHumanApproval: bool(),
    auditTrailRef: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkVesselMaintenanceSchedules = defineLink({
  apiName: "vesselMaintenanceSchedules",
  one: {
    object: objVessel,
    metadata: {
      apiName: "maintenanceSchedules",
      displayName: "maintenanceSchedules",
      pluralDisplayName: "maintenanceSchedules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaintenanceSchedule,
    metadata: {
      apiName: "vessel",
      displayName: "vessel",
      pluralDisplayName: "vessel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVesselEngineParameterLogs = defineLink({
  apiName: "vesselEngineParameterLogs",
  one: {
    object: objVessel,
    metadata: {
      apiName: "engineParameterLogs",
      displayName: "engineParameterLogs",
      pluralDisplayName: "engineParameterLogs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEngineParameterLog,
    metadata: {
      apiName: "vessel",
      displayName: "vessel",
      pluralDisplayName: "vessel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVesselMechanicalFaults = defineLink({
  apiName: "vesselMechanicalFaults",
  one: {
    object: objVessel,
    metadata: {
      apiName: "mechanicalFaults",
      displayName: "mechanicalFaults",
      pluralDisplayName: "mechanicalFaults",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMechanicalFault,
    metadata: {
      apiName: "vessel",
      displayName: "vessel",
      pluralDisplayName: "vessel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVesselFuelLogisticsOrders = defineLink({
  apiName: "vesselFuelLogisticsOrders",
  one: {
    object: objVessel,
    metadata: {
      apiName: "fuelLogisticsOrders",
      displayName: "fuelLogisticsOrders",
      pluralDisplayName: "fuelLogisticsOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFuelLogisticsOrder,
    metadata: {
      apiName: "vessel",
      displayName: "vessel",
      pluralDisplayName: "vessel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMechanicalFaultGovernorDecisions = defineLink({
  apiName: "mechanicalFaultGovernorDecisions",
  one: {
    object: objMechanicalFault,
    metadata: {
      apiName: "governorDecisions",
      displayName: "governorDecisions",
      pluralDisplayName: "governorDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEngineeringGovernorDecision,
    metadata: {
      apiName: "mechanicalFault",
      displayName: "mechanicalFault",
      pluralDisplayName: "mechanicalFault",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionLogEngineParameter = defineCreateObjectAction({
  objectType: objEngineParameterLog,
  apiName: "log-engine-parameter",
  displayName: "Log Engine Parameter",
  description: "Record a new engine parameter telemetry entry for a vessel's engineering room.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    rpm: reqDbl(),
    exhaustTemperature: reqDbl(),
    fuelConsumptionRate: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateMechanicalFault = defineCreateObjectAction({
  objectType: objMechanicalFault,
  apiName: "escalate-mechanical-fault",
  displayName: "Escalate Mechanical Fault",
  description: "Escalate a detected mechanical fault to the governor for approval or hold.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    faultCode: reqStr(),
    severity: reqStr(),
    detectedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleVesselMaintenance = defineCreateObjectAction({
  objectType: objMaintenanceSchedule,
  apiName: "schedule-vessel-maintenance",
  displayName: "Schedule Vessel Maintenance",
  description: "Create or update a maintenance schedule entry for a vessel's engineering systems.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scheduleType: reqStr(),
    plannedStart: reqTs(),
    plannedEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPlaceFuelLogisticsOrder = defineCreateObjectAction({
  objectType: objFuelLogisticsOrder,
  apiName: "place-fuel-logistics-order",
  displayName: "Place Fuel Logistics Order",
  description: "Submit a new bunkering or fuel supply order for a vessel.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    fuelType: reqStr(),
    quantityLitres: reqDbl(),
    portOfDelivery: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGovernorDecision = defineCreateObjectAction({
  objectType: objEngineeringGovernorDecision,
  apiName: "record-governor-decision",
  displayName: "Record Governor Decision",
  description: "Log a governor-gated decision outcome for an engineering action.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionOutcome: reqStr(),
    governorRuleId: reqStr(),
    decidedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
