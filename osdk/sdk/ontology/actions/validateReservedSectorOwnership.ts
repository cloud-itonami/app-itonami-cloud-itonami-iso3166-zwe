import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validateReservedSectorOwnership {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governorId: {
      displayName: 'GovernorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    incorporationType: {
      displayName: 'IncorporationType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isForeignOwned: {
      displayName: 'IsForeignOwned';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    operatorName: {
      displayName: 'OperatorName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Check an operator's ownership structure against applicable reserved-sector rules.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly incorporationType: ActionParam.PrimitiveType<'string'>;

    readonly isForeignOwned?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly operatorName: ActionParam.PrimitiveType<'string'>;

    readonly registrationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Check an operator's ownership structure against applicable reserved-sector rules.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validateReservedSectorOwnership.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validateReservedSectorOwnership.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Check an operator's ownership structure against applicable reserved-sector rules.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [governorId]
 * @param {ActionParam.PrimitiveType<"string">} incorporationType
 * @param {ActionParam.PrimitiveType<"boolean">} [isForeignOwned]
 * @param {ActionParam.PrimitiveType<"string">} operatorName
 * @param {ActionParam.PrimitiveType<"timestamp">} registrationDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validateReservedSectorOwnership extends ActionDefinition<validateReservedSectorOwnership.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateReservedSectorOwnership';
    description: "Check an operator's ownership structure against applicable reserved-sector rules.";
    displayName: 'Validate Reserved-Sector Ownership';
    modifiedEntities: {
      MarketEntryOperator: {
        created: true;
        modified: false;
      };
    };
    parameters: validateReservedSectorOwnership.ParamsDefinition;
    rid: 'ri.action.validate-reserved-sector-ownership';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-reserved-sector-ownership';

    signatures: validateReservedSectorOwnership.Signatures;
  };
  apiName: 'validateReservedSectorOwnership';
  type: 'action';
  unsanitizedApiName: 'validate-reserved-sector-ownership';
  osdkMetadata: typeof $osdkMetadata;
}

export const validateReservedSectorOwnership: validateReservedSectorOwnership = {
  apiName: 'validateReservedSectorOwnership',
  type: 'action',
  unsanitizedApiName: 'validate-reserved-sector-ownership',
  osdkMetadata: $osdkMetadata,
};
