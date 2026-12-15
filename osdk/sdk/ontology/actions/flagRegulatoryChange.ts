import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagRegulatoryChange {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    changeDescription: {
      displayName: 'ChangeDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    changeId: {
      displayName: 'ChangeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    detectedAt: {
      displayName: 'DetectedAt';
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
    impactLevel: {
      displayName: 'ImpactLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    requiresAction: {
      displayName: 'RequiresAction';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Log a detected regulatory change and assess its impact on existing compliance obligations.
   */
  export interface Params {
    readonly changeDescription: ActionParam.PrimitiveType<'string'>;

    readonly changeId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly detectedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly impactLevel: ActionParam.PrimitiveType<'integer'>;

    readonly requiresAction?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log a detected regulatory change and assess its impact on existing compliance obligations.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagRegulatoryChange.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagRegulatoryChange.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log a detected regulatory change and assess its impact on existing compliance obligations.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} changeDescription
 * @param {ActionParam.PrimitiveType<"string">} changeId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} detectedAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} impactLevel
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresAction]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagRegulatoryChange extends ActionDefinition<flagRegulatoryChange.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagRegulatoryChange';
    description: 'Log a detected regulatory change and assess its impact on existing compliance obligations.';
    displayName: 'Flag Regulatory Change';
    modifiedEntities: {
      RegulatoryChange: {
        created: true;
        modified: false;
      };
    };
    parameters: flagRegulatoryChange.ParamsDefinition;
    rid: 'ri.action.flag-regulatory-change';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-regulatory-change';

    signatures: flagRegulatoryChange.Signatures;
  };
  apiName: 'flagRegulatoryChange';
  type: 'action';
  unsanitizedApiName: 'flag-regulatory-change';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagRegulatoryChange: flagRegulatoryChange = {
  apiName: 'flagRegulatoryChange',
  type: 'action',
  unsanitizedApiName: 'flag-regulatory-change',
  osdkMetadata: $osdkMetadata,
};
