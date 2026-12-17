import type { LegalProvision, LegalSource } from "../legal-sources"
import { JUSTICE_PROVISIONS, JUSTICE_SOURCES } from "./extended-sources-justice"
import { RIGHTS_PROVISIONS, RIGHTS_SOURCES } from "./extended-sources-rights"
import { FINANCE_PROVISIONS, FINANCE_SOURCES } from "./extended-sources-finance"

export const EXTENDED_SOURCES: LegalSource[] = [
  ...JUSTICE_SOURCES,
  ...RIGHTS_SOURCES,
  ...FINANCE_SOURCES,
]

export const EXTENDED_PROVISIONS: LegalProvision[] = [
  ...JUSTICE_PROVISIONS,
  ...RIGHTS_PROVISIONS,
  ...FINANCE_PROVISIONS,
]
