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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-zwe under ADR-2608130100 and ADR-0093.",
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

export const objMarketEntryOperator = defineObject({
  apiName: "MarketEntryOperator",
  displayName: "Market-Entry Operator",
  pluralDisplayName: "Market-Entry Operators",
  description: "An already-incorporated entity (co-op, ISCO, UNSPSC segment, or ISIC fork) seeking Zimbabwe public-sector market access.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorName: str(),
    incorporationType: str(),
    registrationDate: ts(),
    isForeignOwned: bool(),
    governorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementRegistration = defineObject({
  apiName: "ProcurementRegistration",
  displayName: "Procurement Registration",
  pluralDisplayName: "Procurement Registrations",
  description: "A registration record for an operator on Zimbabwe's public-procurement portal (e.g. ZPPRA, local tender boards).",
  primaryKeyPropertyApiName: "registrationId",
  titlePropertyApiName: "registrationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    registrationId: str(),
    portalName: str(),
    status: str(),
    submittedAt: ts(),
    expiryDate: ts(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTaxComplianceRecord = defineObject({
  apiName: "TaxComplianceRecord",
  displayName: "Tax Compliance Record",
  pluralDisplayName: "Tax Compliance Records",
  description: "A record tracking an operator's local business and tax registration obligations in Zimbabwe.",
  primaryKeyPropertyApiName: "taxRecordId",
  titlePropertyApiName: "taxRecordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    taxRecordId: str(),
    tinNumber: str(),
    vatRegistered: bool(),
    lastFilingDate: ts(),
    complianceScore: dbl(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReservedSectorRule = defineObject({
  apiName: "ReservedSectorRule",
  displayName: "Reserved-Sector Rule",
  pluralDisplayName: "Reserved-Sector Rules",
  description: "A Zimbabwean regulatory rule governing ownership restrictions in specific economic sectors.",
  primaryKeyPropertyApiName: "ruleId",
  titlePropertyApiName: "ruleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ruleId: str(),
    sectorCode: str(),
    minLocalOwnershipPct: dbl(),
    effectiveDate: ts(),
    isEnforced: bool(),
    registrationId: str(),
    changeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceGovernor = defineObject({
  apiName: "ComplianceGovernor",
  displayName: "Compliance Governor",
  pluralDisplayName: "Compliance Governors",
  description: "An independent market-entry compliance governor instance assigned to guide an operator through Zimbabwean regulatory requirements.",
  primaryKeyPropertyApiName: "governorId",
  titlePropertyApiName: "governorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    governorId: str(),
    governorName: str(),
    activePhase: str(),
    lastAuditAt: ts(),
    isAutomated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryChange = defineObject({
  apiName: "RegulatoryChange",
  displayName: "Regulatory Change",
  pluralDisplayName: "Regulatory Changes",
  description: "A monitored change in Zimbabwean regulation affecting market-entry or procurement compliance.",
  primaryKeyPropertyApiName: "changeId",
  titlePropertyApiName: "changeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    changeId: str(),
    changeDescription: str(),
    detectedAt: ts(),
    impactLevel: int(),
    requiresAction: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOperatorHasRegistration = defineLink({
  apiName: "operatorHasRegistration",
  one: {
    object: objMarketEntryOperator,
    metadata: {
      apiName: "registrations",
      displayName: "registrations",
      pluralDisplayName: "registrations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementRegistration,
    metadata: {
      apiName: "operator",
      displayName: "operator",
      pluralDisplayName: "operator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorHasTaxRecord = defineLink({
  apiName: "operatorHasTaxRecord",
  one: {
    object: objMarketEntryOperator,
    metadata: {
      apiName: "taxRecords",
      displayName: "taxRecords",
      pluralDisplayName: "taxRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTaxComplianceRecord,
    metadata: {
      apiName: "operator",
      displayName: "operator",
      pluralDisplayName: "operator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegistrationSubjectToRule = defineLink({
  apiName: "registrationSubjectToRule",
  one: {
    object: objProcurementRegistration,
    metadata: {
      apiName: "applicableRules",
      displayName: "applicableRules",
      pluralDisplayName: "applicableRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReservedSectorRule,
    metadata: {
      apiName: "registration",
      displayName: "registration",
      pluralDisplayName: "registration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "registrationId",
});

export const linkGovernorOverseesOperator = defineLink({
  apiName: "governorOverseesOperator",
  one: {
    object: objComplianceGovernor,
    metadata: {
      apiName: "overseenOperators",
      displayName: "overseenOperators",
      pluralDisplayName: "overseenOperators",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryOperator,
    metadata: {
      apiName: "governor",
      displayName: "governor",
      pluralDisplayName: "governor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "governorId",
});

export const linkRegulatoryChangeAffectsRule = defineLink({
  apiName: "regulatoryChangeAffectsRule",
  one: {
    object: objRegulatoryChange,
    metadata: {
      apiName: "affectedRules",
      displayName: "affectedRules",
      pluralDisplayName: "affectedRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReservedSectorRule,
    metadata: {
      apiName: "change",
      displayName: "change",
      pluralDisplayName: "change",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "changeId",
});

export const actionRegisterProcurementPortal = defineCreateObjectAction({
  objectType: objProcurementRegistration,
  apiName: "register-procurement-portal",
  displayName: "Register on Procurement Portal",
  description: "Initiate a new procurement registration for an operator on a Zimbabwean public-procurement portal.",
  status: "active",
  parameterConfiguration: {
    registrationId: reqStr(),
    portalName: reqStr(),
    status: reqStr(),
    submittedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateTaxComplianceStatus = defineCreateObjectAction({
  objectType: objTaxComplianceRecord,
  apiName: "update-tax-compliance-status",
  displayName: "Update Tax Compliance Status",
  description: "Record a new tax filing or compliance check result for an operator's tax record.",
  status: "active",
  parameterConfiguration: {
    taxRecordId: reqStr(),
    tinNumber: reqStr(),
    vatRegistered: reqBool(),
    lastFilingDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignComplianceGovernor = defineCreateObjectAction({
  objectType: objComplianceGovernor,
  apiName: "assign-compliance-governor",
  displayName: "Assign Compliance Governor",
  description: "Create and assign a new independent compliance governor to guide an operator's market-entry journey.",
  status: "active",
  parameterConfiguration: {
    governorId: reqStr(),
    governorName: reqStr(),
    activePhase: reqStr(),
    lastAuditAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagRegulatoryChange = defineCreateObjectAction({
  objectType: objRegulatoryChange,
  apiName: "flag-regulatory-change",
  displayName: "Flag Regulatory Change",
  description: "Log a detected regulatory change and assess its impact on existing compliance obligations.",
  status: "active",
  parameterConfiguration: {
    changeId: reqStr(),
    changeDescription: reqStr(),
    detectedAt: reqTs(),
    impactLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateReservedSectorOwnership = defineCreateObjectAction({
  objectType: objMarketEntryOperator,
  apiName: "validate-reserved-sector-ownership",
  displayName: "Validate Reserved-Sector Ownership",
  description: "Check an operator's ownership structure against applicable reserved-sector rules.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operatorName: reqStr(),
    incorporationType: reqStr(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
