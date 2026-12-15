export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-zwe" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.zwemarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Zwe" as const;
export const ONTOLOGY_DISPLAY_NAME = "Zimbabwe Market-Entry Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for navigating Zimbabwe public-sector procurement registration, business/tax compliance, and reserved-sector ownership rules for independent market-entry operators." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/zwe-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MarketEntryOperator": "entityId",
  "ProcurementRegistration": "registrationId",
  "TaxComplianceRecord": "taxRecordId",
  "ReservedSectorRule": "ruleId",
  "ComplianceGovernor": "governorId",
  "RegulatoryChange": "changeId"
} as const;
export const ACTION_BINDINGS = {
  "register-procurement-portal": {
    "objectType": "ProcurementRegistration",
    "primaryKey": "registrationId"
  },
  "update-tax-compliance-status": {
    "objectType": "TaxComplianceRecord",
    "primaryKey": "taxRecordId"
  },
  "assign-compliance-governor": {
    "objectType": "ComplianceGovernor",
    "primaryKey": "governorId"
  },
  "flag-regulatory-change": {
    "objectType": "RegulatoryChange",
    "primaryKey": "changeId"
  },
  "validate-reserved-sector-ownership": {
    "objectType": "MarketEntryOperator",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
