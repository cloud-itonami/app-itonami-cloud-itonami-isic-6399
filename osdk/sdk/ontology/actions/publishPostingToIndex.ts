import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishPostingToIndex {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    clickCount: {
      displayName: 'ClickCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    delistedAt: {
      displayName: 'DelistedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entryId: {
      displayName: 'EntryId';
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
    indexedAt: {
      displayName: 'IndexedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isDelisted: {
      displayName: 'IsDelisted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    postingId: {
      displayName: 'PostingId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    searchRank: {
      displayName: 'SearchRank';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Creates a SearchIndexEntry for a compliant JobPosting, making it visible in the public job-search portal.
   */
  export interface Params {
    readonly clickCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly delistedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entryId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly indexedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly isDelisted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly postingId?: ActionParam.PrimitiveType<'string'> | null;

    readonly searchRank: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a SearchIndexEntry for a compliant JobPosting, making it visible in the public job-search portal.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishPostingToIndex.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishPostingToIndex.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a SearchIndexEntry for a compliant JobPosting, making it visible in the public job-search portal.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} clickCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [delistedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entryId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} indexedAt
 * @param {ActionParam.PrimitiveType<"boolean">} [isDelisted]
 * @param {ActionParam.PrimitiveType<"string">} [postingId]
 * @param {ActionParam.PrimitiveType<"integer">} searchRank
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishPostingToIndex extends ActionDefinition<publishPostingToIndex.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishPostingToIndex';
    description: 'Creates a SearchIndexEntry for a compliant JobPosting, making it visible in the public job-search portal.';
    displayName: 'Publish Posting to Index';
    modifiedEntities: {
      SearchIndexEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: publishPostingToIndex.ParamsDefinition;
    rid: 'ri.action.publish-posting-to-index';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-posting-to-index';

    signatures: publishPostingToIndex.Signatures;
  };
  apiName: 'publishPostingToIndex';
  type: 'action';
  unsanitizedApiName: 'publish-posting-to-index';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishPostingToIndex: publishPostingToIndex = {
  apiName: 'publishPostingToIndex',
  type: 'action',
  unsanitizedApiName: 'publish-posting-to-index',
  osdkMetadata: $osdkMetadata,
};
