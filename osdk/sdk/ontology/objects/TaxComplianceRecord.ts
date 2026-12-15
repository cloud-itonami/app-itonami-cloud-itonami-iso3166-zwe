import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MarketEntryOperator } from './MarketEntryOperator.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace TaxComplianceRecord {
  export type PropertyKeys =
    | 'complianceScore'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'lastFilingDate'
    | 'taxRecordId'
    | 'tinNumber'
    | 'updatedAt'
    | 'validationDigest'
    | 'vatRegistered';

  export interface Links {
    readonly operator: $SingleLinkAccessor<MarketEntryOperator>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ComplianceScore'
     */
    readonly complianceScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastFilingDate'
     */
    readonly lastFilingDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TaxRecordId'
     */
    readonly taxRecordId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'TinNumber'
     */
    readonly tinNumber: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VatRegistered'
     */
    readonly vatRegistered: $PropType['boolean'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<TaxComplianceRecord, TaxComplianceRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TaxComplianceRecord.Props = keyof TaxComplianceRecord.Props,
  > = $Osdk.Instance<TaxComplianceRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TaxComplianceRecord.Props = keyof TaxComplianceRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TaxComplianceRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TaxComplianceRecord';
  primaryKeyApiName: 'taxRecordId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TaxComplianceRecord.ObjectSet;
    props: TaxComplianceRecord.Props;
    linksType: TaxComplianceRecord.Links;
    strictProps: TaxComplianceRecord.StrictProps;
    requiredProps: 'taxRecordId';
    apiName: 'TaxComplianceRecord';
    description: "A record tracking an operator's local business and tax registration obligations in Zimbabwe.";
    displayName: 'Tax Compliance Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      operator: $ObjectMetadata.Link<MarketEntryOperator, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'taxRecordId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ComplianceScore'
       */
      complianceScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastFilingDate'
       */
      lastFilingDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TaxRecordId'
       */
      taxRecordId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TinNumber'
       */
      tinNumber: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VatRegistered'
       */
      vatRegistered: $PropertyDef<'boolean', 'nullable', 'single'>;
    };
    rid: 'ri.TaxComplianceRecord';
    status: 'ACTIVE';
    titleProperty: 'taxRecordId';
    type: 'object';
    visibility: undefined;
  };
}

export const TaxComplianceRecord = {
  type: 'object',
  apiName: 'TaxComplianceRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'taxRecordId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TaxComplianceRecord',
  },
} satisfies TaxComplianceRecord & { internalDoNotUseMetadata: { rid: string } } as TaxComplianceRecord;
