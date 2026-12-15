import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SourceFeed } from './SourceFeed.js';
import type { RegulatoryAssessment } from './RegulatoryAssessment.js';
import type { SearchIndexEntry } from './SearchIndexEntry.js';
import type { OperatorAccount } from './OperatorAccount.js';
import type { FreshnessPolicy } from './FreshnessPolicy.js';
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

export namespace JobPosting {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'employerName'
    | 'executionMode'
    | 'feedId'
    | 'governanceStatus'
    | 'isPublished'
    | 'jurisdictionCode'
    | 'operatorId'
    | 'policyId'
    | 'postingId'
    | 'salaryRangeMax'
    | 'salaryRangeMin'
    | 'title'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly assessments: RegulatoryAssessment.ObjectSet;
    readonly freshnessPolicy: $SingleLinkAccessor<FreshnessPolicy>;
    readonly indexEntries: SearchIndexEntry.ObjectSet;
    readonly operator: $SingleLinkAccessor<OperatorAccount>;
    readonly sourceFeed: $SingleLinkAccessor<SourceFeed>;
  }

  export interface Props {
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
     *   display name: 'EmployerName'
     */
    readonly employerName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FeedId'
     */
    readonly feedId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsPublished'
     */
    readonly isPublished: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'JurisdictionCode'
     */
    readonly jurisdictionCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperatorId'
     */
    readonly operatorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PolicyId'
     */
    readonly policyId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PostingId'
     */
    readonly postingId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SalaryRangeMax'
     */
    readonly salaryRangeMax: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SalaryRangeMin'
     */
    readonly salaryRangeMin: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Title'
     */
    readonly title: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<JobPosting, JobPosting.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof JobPosting.Props = keyof JobPosting.Props,
  > = $Osdk.Instance<JobPosting, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof JobPosting.Props = keyof JobPosting.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface JobPosting extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'JobPosting';
  primaryKeyApiName: 'postingId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: JobPosting.ObjectSet;
    props: JobPosting.Props;
    linksType: JobPosting.Links;
    strictProps: JobPosting.StrictProps;
    requiredProps: 'postingId';
    apiName: 'JobPosting';
    description: 'A single job advertisement ingested from a source feed and managed through the portal lifecycle.';
    displayName: 'Job Posting';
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
      assessments: $ObjectMetadata.Link<RegulatoryAssessment, true>;
      freshnessPolicy: $ObjectMetadata.Link<FreshnessPolicy, false>;
      indexEntries: $ObjectMetadata.Link<SearchIndexEntry, true>;
      operator: $ObjectMetadata.Link<OperatorAccount, false>;
      sourceFeed: $ObjectMetadata.Link<SourceFeed, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'postingId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'EmployerName'
       */
      employerName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FeedId'
       */
      feedId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsPublished'
       */
      isPublished: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'JurisdictionCode'
       */
      jurisdictionCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperatorId'
       */
      operatorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PolicyId'
       */
      policyId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PostingId'
       */
      postingId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SalaryRangeMax'
       */
      salaryRangeMax: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SalaryRangeMin'
       */
      salaryRangeMin: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Title'
       */
      title: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.JobPosting';
    status: 'ACTIVE';
    titleProperty: 'postingId';
    type: 'object';
    visibility: undefined;
  };
}

export const JobPosting = {
  type: 'object',
  apiName: 'JobPosting',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'postingId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.JobPosting',
  },
} satisfies JobPosting & { internalDoNotUseMetadata: { rid: string } } as JobPosting;
