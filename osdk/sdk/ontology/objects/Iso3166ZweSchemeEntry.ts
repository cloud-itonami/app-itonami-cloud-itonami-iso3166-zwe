import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { Iso3166ZweConceptNode } from './Iso3166ZweConceptNode.js';
import type { Iso3166ZweReceipt } from './Iso3166ZweReceipt.js';
import type { RepositoryAnchor } from './RepositoryAnchor.js';
import type { BunruiTaikeiScheme } from './BunruiTaikeiScheme.js';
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

export namespace Iso3166ZweSchemeEntry {
  export type PropertyKeys =
    | 'canonicalParentScheme'
    | 'canonicalTargetId'
    | 'codebookDigest'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'revisionLabel'
    | 'schemeCode'
    | 'schemeEntryId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly canonicalScheme: $SingleLinkAccessor<BunruiTaikeiScheme>;
    readonly conceptNodes: Iso3166ZweConceptNode.ObjectSet;
    readonly persistenceReceipts: Iso3166ZweReceipt.ObjectSet;
    readonly repositoryAnchor: $SingleLinkAccessor<RepositoryAnchor>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CanonicalParentScheme'
     */
    readonly canonicalParentScheme: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CodebookDigest'
     */
    readonly codebookDigest: $PropType['string'] | undefined;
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
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RevisionLabel'
     */
    readonly revisionLabel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SchemeCode'
     */
    readonly schemeCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SchemeEntryId'
     */
    readonly schemeEntryId: $PropType['string'];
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<Iso3166ZweSchemeEntry, Iso3166ZweSchemeEntry.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Iso3166ZweSchemeEntry.Props = keyof Iso3166ZweSchemeEntry.Props,
  > = $Osdk.Instance<Iso3166ZweSchemeEntry, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Iso3166ZweSchemeEntry.Props = keyof Iso3166ZweSchemeEntry.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface Iso3166ZweSchemeEntry extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'Iso3166ZweSchemeEntry';
  primaryKeyApiName: 'schemeEntryId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: Iso3166ZweSchemeEntry.ObjectSet;
    props: Iso3166ZweSchemeEntry.Props;
    linksType: Iso3166ZweSchemeEntry.Links;
    strictProps: Iso3166ZweSchemeEntry.StrictProps;
    requiredProps: 'schemeEntryId';
    apiName: 'Iso3166ZweSchemeEntry';
    description: 'Confirmed canonical scheme entry aligned to oac.BunruiTaikeiScheme (ISO3166-ZWE).';
    displayName: 'ISO3166-ZWE Scheme Entry';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      canonicalScheme: $ObjectMetadata.Link<BunruiTaikeiScheme, false>;
      conceptNodes: $ObjectMetadata.Link<Iso3166ZweConceptNode, true>;
      persistenceReceipts: $ObjectMetadata.Link<Iso3166ZweReceipt, true>;
      repositoryAnchor: $ObjectMetadata.Link<RepositoryAnchor, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'schemeEntryId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CanonicalParentScheme'
       */
      canonicalParentScheme: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CodebookDigest'
       */
      codebookDigest: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RevisionLabel'
       */
      revisionLabel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SchemeCode'
       */
      schemeCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SchemeEntryId'
       */
      schemeEntryId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    };
    rid: 'ri.Iso3166ZweSchemeEntry';
    status: 'ACTIVE';
    titleProperty: 'schemeEntryId';
    type: 'object';
    visibility: undefined;
  };
}

export const Iso3166ZweSchemeEntry = {
  type: 'object',
  apiName: 'Iso3166ZweSchemeEntry',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'schemeEntryId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.Iso3166ZweSchemeEntry',
  },
} satisfies Iso3166ZweSchemeEntry & { internalDoNotUseMetadata: { rid: string } } as Iso3166ZweSchemeEntry;
