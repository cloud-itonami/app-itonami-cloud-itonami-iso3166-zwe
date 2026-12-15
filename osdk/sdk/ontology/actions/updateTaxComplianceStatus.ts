import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateTaxComplianceStatus {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    complianceScore: {
      displayName: 'ComplianceScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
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
      nullable: true;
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
    lastFilingDate: {
      displayName: 'LastFilingDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    taxRecordId: {
      displayName: 'TaxRecordId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    tinNumber: {
      displayName: 'TinNumber';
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
    vatRegistered: {
      displayName: 'VatRegistered';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
  };

  /**
   * Record a new tax filing or compliance check result for an operator's tax record.
   */
  export interface Params {
    readonly complianceScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastFilingDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly taxRecordId: ActionParam.PrimitiveType<'string'>;

    readonly tinNumber: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vatRegistered: ActionParam.PrimitiveType<'boolean'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a new tax filing or compliance check result for an operator's tax record.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateTaxComplianceStatus.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateTaxComplianceStatus.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a new tax filing or compliance check result for an operator's tax record.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [complianceScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} lastFilingDate
 * @param {ActionParam.PrimitiveType<"string">} taxRecordId
 * @param {ActionParam.PrimitiveType<"string">} tinNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"boolean">} vatRegistered
 */
export interface updateTaxComplianceStatus extends ActionDefinition<updateTaxComplianceStatus.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateTaxComplianceStatus';
    description: "Record a new tax filing or compliance check result for an operator's tax record.";
    displayName: 'Update Tax Compliance Status';
    modifiedEntities: {
      TaxComplianceRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: updateTaxComplianceStatus.ParamsDefinition;
    rid: 'ri.action.update-tax-compliance-status';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-tax-compliance-status';

    signatures: updateTaxComplianceStatus.Signatures;
  };
  apiName: 'updateTaxComplianceStatus';
  type: 'action';
  unsanitizedApiName: 'update-tax-compliance-status';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateTaxComplianceStatus: updateTaxComplianceStatus = {
  apiName: 'updateTaxComplianceStatus',
  type: 'action',
  unsanitizedApiName: 'update-tax-compliance-status',
  osdkMetadata: $osdkMetadata,
};
