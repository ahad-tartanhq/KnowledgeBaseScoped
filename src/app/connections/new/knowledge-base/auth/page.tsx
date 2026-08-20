"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { WizardShell } from "@/components/onboarding/wizard-shell";
import { useOnboardingStore } from "@/stores/onboarding-store";
import { useDemoStore } from "@/stores/demo-store";
import { OAUTH_SCOPES } from "@/mocks/fixtures/architecture";
import { Button } from "@/components/shared/button";
import { AlertTriangle, Check, Loader2 } from "lucide-react";

type ConsentState = "idle" | "redirecting" | "consent" | "approved" | "denied" | "missing_scope";

export default function AuthStepPage() {
  const router = useRouter();
  const { draft } = useOnboardingStore();
  const demoFlags = useDemoStore((s) => s.flags);

  return (
    <WizardShell
      title="Connect Confluence"
      description="HyperSync connects to Confluence Cloud using standard OAuth 2.0 (3LO)."
      backHref="/connections/new/knowledge-base/provider"
      onContinue={() => router.push("/connections/new/knowledge-base/site")}
      continueDisabled={!draft.authComplete}
      continueLabel={draft.authComplete ? "Continue" : "Complete authentication to continue"}
    >
      <div className="rounded-lg border border-brand-500 ring-1 ring-brand-500">
        <div className="px-4 py-3">
          <p className="text-sm font-semibold">OAuth 2.0 (3LO)</p>
          <ul className="mt-1 space-y-0.5 text-xs text-foreground-muted">
            <li>You will be redirected to the Atlassian OAuth consent screen.</li>
            <li>You sign in and select the Atlassian site to connect.</li>
            <li>HyperSync exchanges the authorisation code for an Access Token and Refresh Token.</li>
          </ul>
        </div>
        <div className="border-t border-border px-4 py-4">
          <OAuthPanel demoFailure={demoFlags.authenticationFailure} />
        </div>
      </div>
    </WizardShell>
  );
}

function OAuthPanel({ demoFailure }: { demoFailure: boolean }) {
  const { update } = useOnboardingStore();
  const [state, setState] = useState<ConsentState>("idle");

  function connect() {
    setState("redirecting");
    setTimeout(() => setState("consent"), 900);
  }

  function approve() {
    if (demoFailure) {
      setState("missing_scope");
      return;
    }
    setState("approved");
    update({
      authMode: "oauth_3lo",
      authComplete: true,
      connectedPrincipalEmail: "marcus.webb@acme.example",
    });
  }

  function deny() {
    setState("denied");
  }

  return (
    <div className="space-y-3">
      {state === "idle" && (
        <div className="rounded-md bg-surface-muted p-3 text-sm text-foreground-muted">
          You will be redirected to Atlassian to sign in and approve HyperSync&apos;s access to your Confluence
          sites. HyperSync will only ever be able to see what the authorising user can see.
        </div>
      )}
      {state === "idle" && <Button variant="primary" onClick={connect}>Connect Confluence</Button>}

      {state === "redirecting" && (
        <div className="flex items-center gap-2 text-sm text-foreground-muted">
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
          Redirecting to Atlassian...
        </div>
      )}

      {state === "consent" && (
        <div className="rounded-lg border border-border-strong bg-surface-muted p-4">
          <p className="text-xs font-medium text-foreground-subtle">atlassian.com — mock consent</p>
          <p className="mt-2 text-sm font-semibold">HyperSync wants to access your Confluence account</p>
          <p className="mt-1 text-sm text-foreground-muted">
            marcus.webb@acme.example will grant HyperSync the following read-only scopes:
          </p>
          <ul className="mt-2 space-y-1 text-xs text-foreground-muted">
            {OAUTH_SCOPES.map((s) => (
              <li key={s.scope} className="flex items-baseline gap-1.5">
                <code className="rounded bg-surface px-1 py-0.5 text-[11px] text-foreground">{s.scope}</code>
                <span>— {s.purpose}</span>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex gap-2">
            <Button variant="primary" size="sm" onClick={approve}>Allow</Button>
            <Button variant="secondary" size="sm" onClick={deny}>Deny</Button>
          </div>
        </div>
      )}

      {state === "approved" && (
        <div className="flex items-center gap-2 rounded-md bg-success-50 px-3 py-2 text-sm text-success-700">
          <Check className="h-4 w-4" aria-hidden />
          Connected as marcus.webb@acme.example
        </div>
      )}

      {state === "denied" && (
        <div className="space-y-2">
          <div className="flex items-center gap-2 rounded-md bg-danger-50 px-3 py-2 text-sm text-danger-700">
            <AlertTriangle className="h-4 w-4" aria-hidden />
            Consent was denied. HyperSync cannot connect without authorisation.
          </div>
          <Button variant="secondary" size="sm" onClick={() => setState("idle")}>Try again</Button>
        </div>
      )}

      {state === "missing_scope" && (
        <div className="space-y-2">
          <div className="flex items-center gap-2 rounded-md bg-danger-50 px-3 py-2 text-sm text-danger-700">
            <AlertTriangle className="h-4 w-4" aria-hidden />
            Authorisation succeeded, but a required scope (read:page:confluence) was not granted.
          </div>
          <Button variant="secondary" size="sm" onClick={() => setState("idle")}>Retry authorisation</Button>
        </div>
      )}
    </div>
  );
}
