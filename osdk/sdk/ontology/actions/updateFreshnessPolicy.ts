import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateFreshnessPolicy {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    autoDelistEnabled: {
      displayName: 'AutoDelistEnabled';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    maxAgeDays: {
      displayName: 'MaxAgeDays';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    minRefreshIntervalHours: {
      displayName: 'MinRefreshIntervalHours';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    policyId: {
      displayName: 'PolicyId';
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
    updatedBy: {
      displayName: 'UpdatedBy';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Modifies the maxAgeDays, minRefreshIntervalHours, or autoDelistEnabled parameters of an existing FreshnessPolicy.
   */
  export interface Params {
    readonly autoDelistEnabled: ActionParam.PrimitiveType<'boolean'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly maxAgeDays: ActionParam.PrimitiveType<'integer'>;

    readonly minRefreshIntervalHours: ActionParam.PrimitiveType<'integer'>;

    readonly policyId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedBy?: ActionParam.PrimitiveType<'string'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Modifies the maxAgeDays, minRefreshIntervalHours, or autoDelistEnabled parameters of an existing FreshnessPolicy.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateFreshnessPolicy.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateFreshnessPolicy.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Modifies the maxAgeDays, minRefreshIntervalHours, or autoDelistEnabled parameters of an existing FreshnessPolicy.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} autoDelistEnabled
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} maxAgeDays
 * @param {ActionParam.PrimitiveType<"integer">} minRefreshIntervalHours
 * @param {ActionParam.PrimitiveType<"string">} policyId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} [updatedBy]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateFreshnessPolicy extends ActionDefinition<updateFreshnessPolicy.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateFreshnessPolicy';
    description: 'Modifies the maxAgeDays, minRefreshIntervalHours, or autoDelistEnabled parameters of an existing FreshnessPolicy.';
    displayName: 'Update Freshness Policy';
    modifiedEntities: {
      FreshnessPolicy: {
        created: true;
        modified: false;
      };
    };
    parameters: updateFreshnessPolicy.ParamsDefinition;
    rid: 'ri.action.update-freshness-policy';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-freshness-policy';

    signatures: updateFreshnessPolicy.Signatures;
  };
  apiName: 'updateFreshnessPolicy';
  type: 'action';
  unsanitizedApiName: 'update-freshness-policy';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateFreshnessPolicy: updateFreshnessPolicy = {
  apiName: 'updateFreshnessPolicy',
  type: 'action',
  unsanitizedApiName: 'update-freshness-policy',
  osdkMetadata: $osdkMetadata,
};
