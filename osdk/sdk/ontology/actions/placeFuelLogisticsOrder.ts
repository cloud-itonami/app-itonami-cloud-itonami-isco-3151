import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace placeFuelLogisticsOrder {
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
    fuelType: {
      displayName: 'FuelType';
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
    isDelivered: {
      displayName: 'IsDelivered';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    orderedAt: {
      displayName: 'OrderedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    portOfDelivery: {
      displayName: 'PortOfDelivery';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    quantityLitres: {
      displayName: 'QuantityLitres';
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
   * Submit a new bunkering or fuel supply order for a vessel.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fuelType: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDelivered?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly orderedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly portOfDelivery: ActionParam.PrimitiveType<'string'>;

    readonly quantityLitres: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submit a new bunkering or fuel supply order for a vessel.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: placeFuelLogisticsOrder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<placeFuelLogisticsOrder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submit a new bunkering or fuel supply order for a vessel.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} fuelType
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDelivered]
 * @param {ActionParam.PrimitiveType<"timestamp">} [orderedAt]
 * @param {ActionParam.PrimitiveType<"string">} portOfDelivery
 * @param {ActionParam.PrimitiveType<"double">} quantityLitres
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface placeFuelLogisticsOrder extends ActionDefinition<placeFuelLogisticsOrder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'placeFuelLogisticsOrder';
    description: 'Submit a new bunkering or fuel supply order for a vessel.';
    displayName: 'Place Fuel Logistics Order';
    modifiedEntities: {
      FuelLogisticsOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: placeFuelLogisticsOrder.ParamsDefinition;
    rid: 'ri.action.place-fuel-logistics-order';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'place-fuel-logistics-order';

    signatures: placeFuelLogisticsOrder.Signatures;
  };
  apiName: 'placeFuelLogisticsOrder';
  type: 'action';
  unsanitizedApiName: 'place-fuel-logistics-order';
  osdkMetadata: typeof $osdkMetadata;
}

export const placeFuelLogisticsOrder: placeFuelLogisticsOrder = {
  apiName: 'placeFuelLogisticsOrder',
  type: 'action',
  unsanitizedApiName: 'place-fuel-logistics-order',
  osdkMetadata: $osdkMetadata,
};
