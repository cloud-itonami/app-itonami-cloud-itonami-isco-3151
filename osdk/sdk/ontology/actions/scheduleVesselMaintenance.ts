import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleVesselMaintenance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    estimatedHours: {
      displayName: 'EstimatedHours';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isCompleted: {
      displayName: 'IsCompleted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    plannedEnd: {
      displayName: 'PlannedEnd';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    plannedStart: {
      displayName: 'PlannedStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    scheduleType: {
      displayName: 'ScheduleType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Create or update a maintenance schedule entry for a vessel's engineering systems.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedHours?: ActionParam.PrimitiveType<'double'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCompleted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly plannedEnd: ActionParam.PrimitiveType<'timestamp'>;

    readonly plannedStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly scheduleType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create or update a maintenance schedule entry for a vessel's engineering systems.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleVesselMaintenance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleVesselMaintenance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create or update a maintenance schedule entry for a vessel's engineering systems.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"double">} [estimatedHours]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCompleted]
 * @param {ActionParam.PrimitiveType<"timestamp">} plannedEnd
 * @param {ActionParam.PrimitiveType<"timestamp">} plannedStart
 * @param {ActionParam.PrimitiveType<"string">} scheduleType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scheduleVesselMaintenance extends ActionDefinition<scheduleVesselMaintenance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleVesselMaintenance';
    description: "Create or update a maintenance schedule entry for a vessel's engineering systems.";
    displayName: 'Schedule Vessel Maintenance';
    modifiedEntities: {
      MaintenanceSchedule: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleVesselMaintenance.ParamsDefinition;
    rid: 'ri.action.schedule-vessel-maintenance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-vessel-maintenance';

    signatures: scheduleVesselMaintenance.Signatures;
  };
  apiName: 'scheduleVesselMaintenance';
  type: 'action';
  unsanitizedApiName: 'schedule-vessel-maintenance';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleVesselMaintenance: scheduleVesselMaintenance = {
  apiName: 'scheduleVesselMaintenance',
  type: 'action',
  unsanitizedApiName: 'schedule-vessel-maintenance',
  osdkMetadata: $osdkMetadata,
};
