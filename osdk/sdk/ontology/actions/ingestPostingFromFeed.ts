import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace ingestPostingFromFeed {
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
    employerName: {
      displayName: 'EmployerName';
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
    feedId: {
      displayName: 'FeedId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isPublished: {
      displayName: 'IsPublished';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    jurisdictionCode: {
      displayName: 'JurisdictionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    operatorId: {
      displayName: 'OperatorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    policyId: {
      displayName: 'PolicyId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    postingId: {
      displayName: 'PostingId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    salaryRangeMax: {
      displayName: 'SalaryRangeMax';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    salaryRangeMin: {
      displayName: 'SalaryRangeMin';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    title: {
      displayName: 'Title';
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
   * Creates a new JobPosting record from an active SourceFeed, populating core fields and setting the ingestedAt timestamp.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly employerName: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly feedId?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPublished?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly jurisdictionCode: ActionParam.PrimitiveType<'string'>;

    readonly operatorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly policyId?: ActionParam.PrimitiveType<'string'> | null;

    readonly postingId: ActionParam.PrimitiveType<'string'>;

    readonly salaryRangeMax?: ActionParam.PrimitiveType<'double'> | null;

    readonly salaryRangeMin?: ActionParam.PrimitiveType<'double'> | null;

    readonly title: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new JobPosting record from an active SourceFeed, populating core fields and setting the ingestedAt timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: ingestPostingFromFeed.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<ingestPostingFromFeed.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new JobPosting record from an active SourceFeed, populating core fields and setting the ingestedAt timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} employerName
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [feedId]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPublished]
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionCode
 * @param {ActionParam.PrimitiveType<"string">} [operatorId]
 * @param {ActionParam.PrimitiveType<"string">} [policyId]
 * @param {ActionParam.PrimitiveType<"string">} postingId
 * @param {ActionParam.PrimitiveType<"double">} [salaryRangeMax]
 * @param {ActionParam.PrimitiveType<"double">} [salaryRangeMin]
 * @param {ActionParam.PrimitiveType<"string">} title
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface ingestPostingFromFeed extends ActionDefinition<ingestPostingFromFeed.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ingestPostingFromFeed';
    description: 'Creates a new JobPosting record from an active SourceFeed, populating core fields and setting the ingestedAt timestamp.';
    displayName: 'Ingest Posting from Feed';
    modifiedEntities: {
      JobPosting: {
        created: true;
        modified: false;
      };
    };
    parameters: ingestPostingFromFeed.ParamsDefinition;
    rid: 'ri.action.ingest-posting-from-feed';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'ingest-posting-from-feed';

    signatures: ingestPostingFromFeed.Signatures;
  };
  apiName: 'ingestPostingFromFeed';
  type: 'action';
  unsanitizedApiName: 'ingest-posting-from-feed';
  osdkMetadata: typeof $osdkMetadata;
}

export const ingestPostingFromFeed: ingestPostingFromFeed = {
  apiName: 'ingestPostingFromFeed',
  type: 'action',
  unsanitizedApiName: 'ingest-posting-from-feed',
  osdkMetadata: $osdkMetadata,
};
