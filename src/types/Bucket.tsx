export enum BucketTypes  {
  Income = "Income",
  Expense = "Expense",
  Savings = "Savings"
}

export  interface Bucket {
  bucketTotal?: number,
  bucket: {
    id: number;
    name: string;
    icon: string;
    type?: BucketTypes;
  },
  targetAmount?: number;
  targetDate?: string;
}
