"use client";

import { AppShell } from "@/components/app-shell/app-shell";
import { Card, CardBody, CardHeader } from "@/components/shared/card";
import { Badge } from "@/components/shared/badge";
import { ACL_LABELS, ACL_EXPLANATIONS, ACL_TONE } from "@/domain/knowledge/enums";
import type { KnowledgeAclCompleteness } from "@/domain/knowledge/enums";

const ACL_STATES: KnowledgeAclCompleteness[] = ["complete", "partial", "principal_only", "unavailable"];

export default function SettingsPermissionsPage() {
  return (
    <AppShell title="Permissions" description="How HyperSync reasons about source access, ACL completeness, and fail-closed retrieval.">
      <div className="space-y-4">
        <Card>
          <CardBody className="text-sm text-foreground-muted">
            HyperSync can access only what the connected source identity can access. HyperSync permissions can
            narrow that access further for employees, but must never broaden it beyond what the source grants.
          </CardBody>
        </Card>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {ACL_STATES.map((state) => (
            <Card key={state}>
              <CardHeader>
                <Badge tone={ACL_TONE[state]}>{ACL_LABELS[state]}</Badge>
              </CardHeader>
              <CardBody className="text-sm text-foreground-muted">{ACL_EXPLANATIONS[state]}</CardBody>
            </Card>
          ))}
        </div>

        <Card>
          <CardHeader><p className="text-sm font-semibold">Fail-closed rule</p></CardHeader>
          <CardBody>
            <pre className="overflow-x-auto rounded-md bg-surface-muted p-3 text-xs leading-6">
{`if (
  item.isRestricted &&
  item.accessSnapshot.aclCompleteness !== "complete" &&
  !explicitHyperSyncPolicyAllows(activePrincipal, item)
) {
  return denyAccess();
}`}
            </pre>
            <p className="mt-2 text-sm text-foreground-muted">
              Unresolved access is never treated as broad access. This is enforced in the data layer, not only in
              the UI, so hidden items never leak into counts, filters, query summaries, or citation lists.
            </p>
          </CardBody>
        </Card>
      </div>
    </AppShell>
  );
}
