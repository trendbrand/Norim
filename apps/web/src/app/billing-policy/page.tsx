import { LegalPageLayout } from "@/components/LegalPageLayout";
import { LEGAL_DOCUMENTS } from "@/lib/website-content";
export const metadata = { title: "Subscription & Billing Policy | NormInvoice", description: LEGAL_DOCUMENTS["subscription-billing"].subtitle, alternates: { canonical: "/billing-policy" } };
export default function BillingPolicyAliasPage() { return <LegalPageLayout doc={LEGAL_DOCUMENTS["subscription-billing"]} />; }
