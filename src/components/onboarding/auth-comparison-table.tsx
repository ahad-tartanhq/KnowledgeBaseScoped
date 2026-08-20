const ROWS = [
  { method: "OAuth 3LO", bestFor: "Self-serve", redirect: "Yes", rotation: "Automatic refresh", recommended: "Default" },
  { method: "Service Account 2LO", bestFor: "Enterprise", redirect: "No", rotation: "Client-secret lifecycle", recommended: "Enterprise" },
  { method: "Service Account API Token", bestFor: "Controlled fallback", redirect: "No", rotation: "Manual", recommended: "Conditional" },
];

export function AuthComparisonTable() {
  return (
    <div className="overflow-x-auto rounded-lg border border-border">
      <table className="w-full text-left text-sm">
        <thead className="bg-surface-muted text-xs text-foreground-subtle">
          <tr>
            <th className="px-4 py-2 font-medium">Method</th>
            <th className="px-4 py-2 font-medium">Best for</th>
            <th className="px-4 py-2 font-medium">User redirect</th>
            <th className="px-4 py-2 font-medium">Rotation</th>
            <th className="px-4 py-2 font-medium">Recommended</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {ROWS.map((row) => (
            <tr key={row.method}>
              <td className="px-4 py-2 font-medium">{row.method}</td>
              <td className="px-4 py-2 text-foreground-muted">{row.bestFor}</td>
              <td className="px-4 py-2 text-foreground-muted">{row.redirect}</td>
              <td className="px-4 py-2 text-foreground-muted">{row.rotation}</td>
              <td className="px-4 py-2 text-foreground-muted">{row.recommended}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
