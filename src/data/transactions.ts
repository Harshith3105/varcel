export interface Transaction {
  transactionId: string;
  amount: number;
  location: string;
  timestamp: string;
  userId: string;
  deviceType: string;
  isFraud?: boolean;
}

export interface CheckResult {
  transactionId: string;
  isFraud: boolean;
  confidenceScore: number;
  reasons: string[];
  transaction: Transaction;
}

export const transactions: Transaction[] = [
  { transactionId: "TXN10001", amount: 250, location: "New York, US", timestamp: "2025-02-20T10:30:00Z", userId: "USR001", deviceType: "Mobile" },
  { transactionId: "TXN10002", amount: 89000, location: "Lagos, NG", timestamp: "2025-02-20T10:31:00Z", userId: "USR002", deviceType: "Desktop" },
  { transactionId: "TXN10003", amount: 1200, location: "London, UK", timestamp: "2025-02-20T11:00:00Z", userId: "USR003", deviceType: "Tablet" },
  { transactionId: "TXN10004", amount: 75000, location: "Unknown", timestamp: "2025-02-20T11:05:00Z", userId: "USR004", deviceType: "Desktop" },
  { transactionId: "TXN10005", amount: 45, location: "Tokyo, JP", timestamp: "2025-02-20T12:00:00Z", userId: "USR005", deviceType: "Mobile" },
  { transactionId: "TXN10006", amount: 62000, location: "Moscow, RU", timestamp: "2025-02-20T12:01:00Z", userId: "USR001", deviceType: "Desktop" },
  { transactionId: "TXN10007", amount: 340, location: "Berlin, DE", timestamp: "2025-02-20T13:15:00Z", userId: "USR006", deviceType: "Mobile" },
  { transactionId: "TXN10008", amount: 99500, location: "Unknown", timestamp: "2025-02-20T13:16:00Z", userId: "USR007", deviceType: "Desktop" },
  { transactionId: "TXN10009", amount: 520, location: "Paris, FR", timestamp: "2025-02-20T14:00:00Z", userId: "USR008", deviceType: "Mobile" },
  { transactionId: "TXN10010", amount: 150, location: "Sydney, AU", timestamp: "2025-02-20T14:30:00Z", userId: "USR009", deviceType: "Tablet" },
  { transactionId: "TXN10011", amount: 78000, location: "Unknown", timestamp: "2025-02-20T14:31:00Z", userId: "USR010", deviceType: "Desktop" },
  { transactionId: "TXN10012", amount: 30, location: "Toronto, CA", timestamp: "2025-02-20T15:00:00Z", userId: "USR011", deviceType: "Mobile" },
  { transactionId: "TXN10013", amount: 55000, location: "Dubai, AE", timestamp: "2025-02-20T15:05:00Z", userId: "USR002", deviceType: "Desktop" },
  { transactionId: "TXN10014", amount: 410, location: "Seoul, KR", timestamp: "2025-02-20T16:00:00Z", userId: "USR012", deviceType: "Mobile" },
  { transactionId: "TXN10015", amount: 87000, location: "Unknown", timestamp: "2025-02-20T16:02:00Z", userId: "USR004", deviceType: "Desktop" },
  { transactionId: "TXN10016", amount: 680, location: "Singapore, SG", timestamp: "2025-02-20T17:00:00Z", userId: "USR013", deviceType: "Tablet" },
  { transactionId: "TXN10017", amount: 120, location: "Mumbai, IN", timestamp: "2025-02-20T17:30:00Z", userId: "USR014", deviceType: "Mobile" },
  { transactionId: "TXN10018", amount: 93000, location: "Unknown", timestamp: "2025-02-20T17:31:00Z", userId: "USR007", deviceType: "Desktop" },
  { transactionId: "TXN10019", amount: 275, location: "São Paulo, BR", timestamp: "2025-02-20T18:00:00Z", userId: "USR015", deviceType: "Mobile" },
  { transactionId: "TXN10020", amount: 51000, location: "Lagos, NG", timestamp: "2025-02-20T18:05:00Z", userId: "USR002", deviceType: "Desktop" },
  { transactionId: "TXN10021", amount: 95, location: "Amsterdam, NL", timestamp: "2025-02-20T19:00:00Z", userId: "USR016", deviceType: "Mobile" },
  { transactionId: "TXN10022", amount: 67000, location: "Unknown", timestamp: "2025-02-20T19:01:00Z", userId: "USR010", deviceType: "Desktop" },
  { transactionId: "TXN10023", amount: 1800, location: "Chicago, US", timestamp: "2025-02-20T20:00:00Z", userId: "USR017", deviceType: "Tablet" },
  { transactionId: "TXN10024", amount: 42000, location: "Kyiv, UA", timestamp: "2025-02-20T20:05:00Z", userId: "USR018", deviceType: "Desktop" },
  { transactionId: "TXN10025", amount: 160, location: "Oslo, NO", timestamp: "2025-02-20T21:00:00Z", userId: "USR019", deviceType: "Mobile" },
];

const FRAUD_THRESHOLD = 50000;
const SUSPICIOUS_LOCATIONS = ["Unknown"];

export function checkTransaction(transactionId: string): CheckResult | null {
  const txn = transactions.find(
    (t) => t.transactionId.toLowerCase() === transactionId.trim().toLowerCase()
  );

  if (!txn) return null;

  const reasons: string[] = [];
  let score = 0;

  // Rule 1: High amount
  if (txn.amount > FRAUD_THRESHOLD) {
    score += 0.4;
    reasons.push(`High amount: $${txn.amount.toLocaleString()}`);
  }

  // Rule 2: Suspicious location
  if (SUSPICIOUS_LOCATIONS.includes(txn.location)) {
    score += 0.3;
    reasons.push(`Suspicious location: ${txn.location}`);
  }

  // Rule 3: High frequency (same userId with multiple transactions)
  const userTxns = transactions.filter((t) => t.userId === txn.userId);
  if (userTxns.length >= 3) {
    score += 0.2;
    reasons.push(`High frequency: ${userTxns.length} transactions from user`);
  }

  // Rule 4: Desktop + high amount combo
  if (txn.deviceType === "Desktop" && txn.amount > 40000) {
    score += 0.1;
    reasons.push("Desktop device with high-value transaction");
  }

  const confidenceScore = Math.min(score, 0.99);
  const isFraud = confidenceScore >= 0.4;

  if (!isFraud) {
    reasons.length = 0;
    reasons.push("No suspicious patterns detected");
  }

  return {
    transactionId: txn.transactionId,
    isFraud,
    confidenceScore: Math.round(confidenceScore * 100) / 100,
    reasons,
    transaction: txn,
  };
}
