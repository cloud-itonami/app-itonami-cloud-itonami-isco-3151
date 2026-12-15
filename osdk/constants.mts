export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-3151" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-315-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.marineengineeringcoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco3151" as const;
export const ONTOLOGY_DISPLAY_NAME = "Ships' Engineering Coordination" as const;
export const ONTOLOGY_SUMMARY = "ISCO-08 3151 ontology for vessel maintenance scheduling, engine parameter logging, mechanical fault escalation, and fuel logistics coordination under a governor-gated actor." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/marine-engineering-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "Vessel": "entityId",
  "MaintenanceSchedule": "entityId",
  "EngineParameterLog": "entityId",
  "MechanicalFault": "entityId",
  "FuelLogisticsOrder": "entityId",
  "EngineeringGovernorDecision": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-engine-parameter": {
    "objectType": "EngineParameterLog",
    "primaryKey": "entityId"
  },
  "escalate-mechanical-fault": {
    "objectType": "MechanicalFault",
    "primaryKey": "entityId"
  },
  "schedule-vessel-maintenance": {
    "objectType": "MaintenanceSchedule",
    "primaryKey": "entityId"
  },
  "place-fuel-logistics-order": {
    "objectType": "FuelLogisticsOrder",
    "primaryKey": "entityId"
  },
  "record-governor-decision": {
    "objectType": "EngineeringGovernorDecision",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
