type Payment =
  | { kind: "card"; amount: number; last4: string }
  | { kind: "bank"; amount: number; accountSuffix: string }
  | { kind: "cash"; amount: number };

function assertNever(value: never): never {
  throw new Error(`Unhandled payment variant: ${JSON.stringify(value)}`);
}

function describePayment(payment: Payment): string {
  switch (payment.kind) {
    case "card":
      return `Card ending ${payment.last4}: ${payment.amount.toFixed(2)}`;
    case "bank":
      return `Bank account ending ${payment.accountSuffix}: ${payment.amount.toFixed(2)}`;
    case "cash":
      return `Cash payment: ${payment.amount.toFixed(2)}`;
    default:
      return assertNever(payment);
  }
}

const examples: Payment[] = [
  { kind: "card", amount: 24.5, last4: "2048" },
  { kind: "bank", amount: 81, accountSuffix: "7712" },
  { kind: "cash", amount: 12.25 },
];

console.log("Discriminated union examples");
for (const payment of examples) {
  console.log("-", describePayment(payment));
}

console.log("\nAdd a new Payment variant and TypeScript will point to the unhandled branch.");
