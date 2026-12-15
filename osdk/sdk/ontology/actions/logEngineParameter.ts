import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logEngineParameter {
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    exhaustTemperature: {
      displayName: 'ExhaustTemperature';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    fuelConsumptionRate: {
      displayName: 'FuelConsumptionRate';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    loggedAt: {
      displayName: 'LoggedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    lubricatingOilPressure: {
      displayName: 'LubricatingOilPressure';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    rpm: {
      displayName: 'Rpm';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Record a new engine parameter telemetry entry for a vessel's engineering room.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly exhaustTemperature: ActionParam.PrimitiveType<'double'>;

    readonly fuelConsumptionRate: ActionParam.PrimitiveType<'double'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly loggedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly lubricatingOilPressure?: ActionParam.PrimitiveType<'double'> | null;

    readonly rpm: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a new engine parameter telemetry entry for a vessel's engineering room.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logEngineParameter.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logEngineParameter.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a new engine parameter telemetry entry for a vessel's engineering room.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} exhaustTemperature
 * @param {ActionParam.PrimitiveType<"double">} fuelConsumptionRate
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [loggedAt]
 * @param {ActionParam.PrimitiveType<"double">} [lubricatingOilPressure]
 * @param {ActionParam.PrimitiveType<"double">} rpm
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logEngineParameter extends ActionDefinition<logEngineParameter.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logEngineParameter';
    description: "Record a new engine parameter telemetry entry for a vessel's engineering room.";
    displayName: 'Log Engine Parameter';
    modifiedEntities: {
      EngineParameterLog: {
        created: true;
        modified: false;
      };
    };
    parameters: logEngineParameter.ParamsDefinition;
    rid: 'ri.action.log-engine-parameter';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-engine-parameter';

    signatures: logEngineParameter.Signatures;
  };
  apiName: 'logEngineParameter';
  type: 'action';
  unsanitizedApiName: 'log-engine-parameter';
  osdkMetadata: typeof $osdkMetadata;
}

export const logEngineParameter: logEngineParameter = {
  apiName: 'logEngineParameter',
  type: 'action',
  unsanitizedApiName: 'log-engine-parameter',
  osdkMetadata: $osdkMetadata,
};
