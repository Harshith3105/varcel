import { CheckCircle2, XCircle, MapPin, DollarSign, Clock, User, Monitor, TrendingUp } from "lucide-react";
import type { CheckResult } from "@/data/transactions";

interface Props {
  result: CheckResult;
}

export const TransactionResult = ({ result }: Props) => {
  const { isFraud, confidenceScore, reasons, transaction } = result;

  return (
    <div
      className={`glass-card mt-6 w-full max-w-lg relative z-10 overflow-hidden ${
        isFraud ? "glow-fraud" : "glow-success"
      }`}
    >
      {/* Status banner */}
      <div
        className={`px-6 py-4 flex items-center gap-3 ${
          isFraud ? "bg-fraud/10" : "bg-success/10"
        }`}
      >
        {isFraud ? (
          <XCircle className="w-6 h-6 text-fraud" />
        ) : (
          <CheckCircle2 className="w-6 h-6 text-success" />
        )}
        <div>
          <h2
            className={`font-bold text-lg ${
              isFraud ? "text-fraud" : "text-success"
            }`}
          >
            {isFraud ? "Fraudulent Transaction" : "Legitimate Transaction"}
          </h2>
          <p className="text-muted-foreground text-xs font-mono">
            {result.transactionId}
          </p>
        </div>
        <div className="ml-auto text-right">
          <div className="text-xs text-muted-foreground">Confidence</div>
          <div
            className={`text-xl font-bold font-mono ${
              isFraud ? "text-fraud" : "text-success"
            }`}
          >
            {Math.round(confidenceScore * 100)}%
          </div>
        </div>
      </div>

      {/* Confidence bar */}
      <div className="px-6 pt-3">
        <div className="w-full h-1.5 rounded-full bg-muted">
          <div
            className={`h-full rounded-full transition-all duration-700 ${
              isFraud ? "bg-fraud" : "bg-success"
            }`}
            style={{ width: `${confidenceScore * 100}%` }}
          />
        </div>
      </div>

      {/* Details */}
      <div className="p-6 grid grid-cols-2 gap-3">
        <Detail icon={<DollarSign className="w-3.5 h-3.5" />} label="Amount" value={`$${transaction.amount.toLocaleString()}`} />
        <Detail icon={<MapPin className="w-3.5 h-3.5" />} label="Location" value={transaction.location} />
        <Detail icon={<Clock className="w-3.5 h-3.5" />} label="Time" value={new Date(transaction.timestamp).toLocaleString()} />
        <Detail icon={<User className="w-3.5 h-3.5" />} label="User" value={transaction.userId} />
        <Detail icon={<Monitor className="w-3.5 h-3.5" />} label="Device" value={transaction.deviceType} />
        <Detail icon={<TrendingUp className="w-3.5 h-3.5" />} label="Risk Score" value={`${Math.round(confidenceScore * 100)}/100`} />
      </div>

      {/* Reasons */}
      {reasons.length > 0 && (
        <div className="px-6 pb-6">
          <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
            {isFraud ? "Risk Factors" : "Analysis"}
          </h3>
          <ul className="space-y-1.5">
            {reasons.map((reason, i) => (
              <li
                key={i}
                className={`text-sm flex items-center gap-2 ${
                  isFraud ? "text-fraud/80" : "text-success/80"
                }`}
              >
                <span className={`w-1 h-1 rounded-full ${isFraud ? "bg-fraud" : "bg-success"}`} />
                {reason}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

const Detail = ({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) => (
  <div className="flex items-start gap-2 p-2.5 rounded-lg bg-muted/30">
    <span className="text-muted-foreground mt-0.5">{icon}</span>
    <div>
      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className="text-sm font-medium text-foreground font-mono">{value}</div>
    </div>
  </div>
);
