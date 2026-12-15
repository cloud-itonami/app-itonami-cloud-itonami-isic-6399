import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-6399 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objJobPosting = defineObject({
  apiName: "JobPosting",
  displayName: "Job Posting",
  pluralDisplayName: "Job Postings",
  description: "A single job advertisement ingested from a source feed and managed through the portal lifecycle.",
  primaryKeyPropertyApiName: "postingId",
  titlePropertyApiName: "postingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    postingId: str(),
    title: str(),
    employerName: str(),
    jurisdictionCode: str(),
    salaryRangeMin: dbl(),
    salaryRangeMax: dbl(),
    isPublished: bool(),
    feedId: str(),
    operatorId: str(),
    policyId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSourceFeed = defineObject({
  apiName: "SourceFeed",
  displayName: "Source Feed",
  pluralDisplayName: "Source Feeds",
  description: "An upstream data feed from which job postings are ingested into the portal.",
  primaryKeyPropertyApiName: "feedId",
  titlePropertyApiName: "feedId",
  implementsInterfaces: interfaceMapping,
  properties: {
    feedId: str(),
    feedUrl: str(),
    feedName: str(),
    isActive: bool(),
    lastSyncAt: ts(),
    ingestionIntervalMinutes: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryAssessment = defineObject({
  apiName: "RegulatoryAssessment",
  displayName: "Regulatory Assessment",
  pluralDisplayName: "Regulatory Assessments",
  description: "A per-jurisdiction job-advertising regulatory evaluation applied to a posting.",
  primaryKeyPropertyApiName: "assessmentId",
  titlePropertyApiName: "assessmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    assessmentId: str(),
    jurisdictionCode: str(),
    complianceStatus: str(),
    violationCount: int(),
    assessedAt: ts(),
    requiresRemediation: bool(),
    postingId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSearchIndexEntry = defineObject({
  apiName: "SearchIndexEntry",
  displayName: "Search Index Entry",
  pluralDisplayName: "Search Index Entrys",
  description: "A published entry in the public job-search index, representing a live posting visible to job seekers.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    indexedAt: ts(),
    searchRank: int(),
    clickCount: int(),
    isDelisted: bool(),
    delistedAt: ts(),
    postingId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorAccount = defineObject({
  apiName: "OperatorAccount",
  displayName: "Operator Account",
  pluralDisplayName: "Operator Accounts",
  description: "A qualified operator who manages the job-search portal, including ingest configuration and posting governance.",
  primaryKeyPropertyApiName: "operatorId",
  titlePropertyApiName: "operatorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    operatorId: str(),
    operatorName: str(),
    operatorRole: str(),
    isVerified: bool(),
    registeredAt: ts(),
    lastActiveAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFreshnessPolicy = defineObject({
  apiName: "FreshnessPolicy",
  displayName: "Freshness Policy",
  pluralDisplayName: "Freshness Policys",
  description: "A configurable policy governing when postings are delisted based on age and staleness criteria.",
  primaryKeyPropertyApiName: "policyId",
  titlePropertyApiName: "policyId",
  implementsInterfaces: interfaceMapping,
  properties: {
    policyId: str(),
    maxAgeDays: int(),
    minRefreshIntervalHours: int(),
    autoDelistEnabled: bool(),
    updatedBy: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSourceFeedProvidesPosting = defineLink({
  apiName: "sourceFeedProvidesPosting",
  one: {
    object: objSourceFeed,
    metadata: {
      apiName: "postings",
      displayName: "postings",
      pluralDisplayName: "postings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJobPosting,
    metadata: {
      apiName: "sourceFeed",
      displayName: "sourceFeed",
      pluralDisplayName: "sourceFeed",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "feedId",
});

export const linkJobPostingHasAssessment = defineLink({
  apiName: "jobPostingHasAssessment",
  one: {
    object: objJobPosting,
    metadata: {
      apiName: "assessments",
      displayName: "assessments",
      pluralDisplayName: "assessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryAssessment,
    metadata: {
      apiName: "jobPosting",
      displayName: "jobPosting",
      pluralDisplayName: "jobPosting",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "postingId",
});

export const linkJobPostingIndexedAs = defineLink({
  apiName: "jobPostingIndexedAs",
  one: {
    object: objJobPosting,
    metadata: {
      apiName: "indexEntries",
      displayName: "indexEntries",
      pluralDisplayName: "indexEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSearchIndexEntry,
    metadata: {
      apiName: "jobPosting",
      displayName: "jobPosting",
      pluralDisplayName: "jobPosting",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "postingId",
});

export const linkOperatorManagesPosting = defineLink({
  apiName: "operatorManagesPosting",
  one: {
    object: objOperatorAccount,
    metadata: {
      apiName: "managedPostings",
      displayName: "managedPostings",
      pluralDisplayName: "managedPostings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJobPosting,
    metadata: {
      apiName: "operator",
      displayName: "operator",
      pluralDisplayName: "operator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operatorId",
});

export const linkFreshnessPolicyGovernsPosting = defineLink({
  apiName: "freshnessPolicyGovernsPosting",
  one: {
    object: objFreshnessPolicy,
    metadata: {
      apiName: "governedPostings",
      displayName: "governedPostings",
      pluralDisplayName: "governedPostings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJobPosting,
    metadata: {
      apiName: "freshnessPolicy",
      displayName: "freshnessPolicy",
      pluralDisplayName: "freshnessPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "policyId",
});

export const actionIngestPostingFromFeed = defineCreateObjectAction({
  objectType: objJobPosting,
  apiName: "ingest-posting-from-feed",
  displayName: "Ingest Posting from Feed",
  description: "Creates a new JobPosting record from an active SourceFeed, populating core fields and setting the ingestedAt timestamp.",
  status: "active",
  parameterConfiguration: {
    postingId: reqStr(),
    title: reqStr(),
    employerName: reqStr(),
    jurisdictionCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunRegulatoryAssessment = defineCreateObjectAction({
  objectType: objRegulatoryAssessment,
  apiName: "run-regulatory-assessment",
  displayName: "Run Regulatory Assessment",
  description: "Executes a jurisdiction-specific job-advertising regulatory check on a posting and records the compliance verdict.",
  status: "active",
  parameterConfiguration: {
    assessmentId: reqStr(),
    jurisdictionCode: reqStr(),
    complianceStatus: reqStr(),
    violationCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishPostingToIndex = defineCreateObjectAction({
  objectType: objSearchIndexEntry,
  apiName: "publish-posting-to-index",
  displayName: "Publish Posting to Index",
  description: "Creates a SearchIndexEntry for a compliant JobPosting, making it visible in the public job-search portal.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    indexedAt: reqTs(),
    searchRank: reqInt(),
    clickCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDelistStalePosting = defineCreateObjectAction({
  objectType: objSearchIndexEntry,
  apiName: "delist-stale-posting",
  displayName: "Delist Stale Posting",
  description: "Marks a SearchIndexEntry as delisted when it exceeds the freshness policy's maxAgeDays threshold.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    indexedAt: reqTs(),
    searchRank: reqInt(),
    clickCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyOperatorIdentity = defineCreateObjectAction({
  objectType: objOperatorAccount,
  apiName: "verify-operator-identity",
  displayName: "Verify Operator Identity",
  description: "Sets the isVerified flag to true for an OperatorAccount after identity confirmation through the portal's identity subsystem.",
  status: "active",
  parameterConfiguration: {
    operatorId: reqStr(),
    operatorName: reqStr(),
    operatorRole: reqStr(),
    isVerified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateFreshnessPolicy = defineCreateObjectAction({
  objectType: objFreshnessPolicy,
  apiName: "update-freshness-policy",
  displayName: "Update Freshness Policy",
  description: "Modifies the maxAgeDays, minRefreshIntervalHours, or autoDelistEnabled parameters of an existing FreshnessPolicy.",
  status: "active",
  parameterConfiguration: {
    policyId: reqStr(),
    maxAgeDays: reqInt(),
    minRefreshIntervalHours: reqInt(),
    autoDelistEnabled: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
