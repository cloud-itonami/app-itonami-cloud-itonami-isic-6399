export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-6399" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-639-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.metajobsearchportal" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic6399" as const;
export const ONTOLOGY_DISPLAY_NAME = "Meta Job Search Portal Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC 6399 meta job-search operations covering posting ingest, regulatory assessment, publication, and freshness-driven delisting across a public job-search portal." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/meta-job-search-portal-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "JobPosting": "postingId",
  "SourceFeed": "feedId",
  "RegulatoryAssessment": "assessmentId",
  "SearchIndexEntry": "entryId",
  "OperatorAccount": "operatorId",
  "FreshnessPolicy": "policyId"
} as const;
export const ACTION_BINDINGS = {
  "ingest-posting-from-feed": {
    "objectType": "JobPosting",
    "primaryKey": "postingId"
  },
  "run-regulatory-assessment": {
    "objectType": "RegulatoryAssessment",
    "primaryKey": "assessmentId"
  },
  "publish-posting-to-index": {
    "objectType": "SearchIndexEntry",
    "primaryKey": "entryId"
  },
  "delist-stale-posting": {
    "objectType": "SearchIndexEntry",
    "primaryKey": "entryId"
  },
  "verify-operator-identity": {
    "objectType": "OperatorAccount",
    "primaryKey": "operatorId"
  },
  "update-freshness-policy": {
    "objectType": "FreshnessPolicy",
    "primaryKey": "policyId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
