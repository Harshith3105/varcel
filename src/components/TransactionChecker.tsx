import { useState } from "react";
import { Search, Shield, ShieldAlert, Loader2, AlertTriangle } from "lucide-react";
import { checkTransaction, type CheckResult } from "@/data/transactions";
import { TransactionResult } from "./TransactionResult";

const TransactionChecker = () => {
  const [transactionId, setTransactionId] = useState("");
  const [result, setResult] = useState<CheckResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [checked, setChecked] = useState(false);

  const handleCheck = async () => {
    if (!transactionId.trim()) {
      setError("Please enter a Transaction ID");
      return;
    }

    setError("");
    setResult(null);
    setLoading(true);
    setChecked(false);

    // Simulate network delay
    await new Promise((r) => setTimeout(r, 1200));

    const res = checkTransaction(transactionId);
    setLoading(false);
    setChecked(true);

    if (!res) {
      setError(`Transaction "${transactionId}" not found`);
      return;
    }

    setResult(res);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(160_80%_45%/0.04),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,hsl(0_72%_55%/0.03),transparent_60%)]" />

      {/* Header */}
      <div className="text-center mb-8 relative z-10">
        <div className="flex items-center justify-center gap-3 mb-3">
          <Shield className="w-8 h-8 text-primary" />
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
            Fraud Detection
          </h1>
        </div>
        <p className="text-muted-foreground text-sm md:text-base max-w-md">
          Enter a Transaction ID to analyze for fraudulent activity
        </p>
      </div>

      {/* Checker Card */}
      <div className="glass-card p-6 md:p-8 w-full max-w-lg relative z-10">
        <div className="flex gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              value={transactionId}
              onChange={(e) => setTransactionId(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleCheck()}
              placeholder="e.g. TXN10001"
              className="w-full pl-10 pr-4 py-3 rounded-lg bg-muted/50 border border-border text-foreground placeholder:text-muted-foreground font-mono text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all"
            />
          </div>
          <button
            onClick={handleCheck}
            disabled={loading}
            className="px-5 py-3 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:brightness-110 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 shrink-0"
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <ShieldAlert className="w-4 h-4" />
            )}
            {loading ? "Checking..." : "Check"}
          </button>
        </div>

        {error && (
          <div className="mt-4 flex items-center gap-2 text-fraud text-sm bg-fraud/10 border border-fraud/20 rounded-lg px-4 py-3">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            {error}
          </div>
        )}
      </div>

      {/* Result */}
      {result && <TransactionResult result={result} />}

      {/* Sample IDs */}
      {!checked && !loading && (
        <div className="mt-8 text-center relative z-10">
          <p className="text-muted-foreground text-xs mb-2">Try these sample IDs:</p>
          <div className="flex flex-wrap justify-center gap-2">
            {["TXN10001", "TXN10002", "TXN10004", "TXN10005", "TXN10008"].map((id) => (
              <button
                key={id}
                onClick={() => setTransactionId(id)}
                className="font-mono text-xs px-3 py-1.5 rounded-md bg-muted/50 border border-border text-muted-foreground hover:text-foreground hover:border-primary/30 transition-all"
              >
                {id}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default TransactionChecker;
