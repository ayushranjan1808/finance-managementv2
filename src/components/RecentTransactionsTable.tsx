import { RecentTransaction } from "@/hooks/useDashboardData";

interface RecentTransactionsTableProps {
    transactions: RecentTransaction[];
}

export function RecentTransactionsTable({ transactions }: RecentTransactionsTableProps) {
    return (
        <div className="bg-zinc-900 p-6 rounded-xl shadow-lg border border-zinc-800">
            <h3 className="text-xl font-semibold text-white mb-6">Recent Transactions</h3>
            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-zinc-400">
                    <thead className="text-xs uppercase bg-zinc-800 text-zinc-300">
                        <tr>
                            <th className="px-4 py-3 rounded-l-lg">Date</th>
                            <th className="px-4 py-3">Description</th>
                            <th className="px-4 py-3">Category</th>
                            <th className="px-4 py-3 text-right rounded-r-lg">Amount</th>
                        </tr>
                    </thead>
                    <tbody>
                        {transactions.map((tx) => (
                            <tr key={tx.id} className="border-b border-zinc-800 hover:bg-zinc-800/50 transition-colors">
                                <td className="px-4 py-3">{tx.date}</td>
                                <td className="px-4 py-3 font-medium text-white">{tx.description}</td>
                                <td className="px-4 py-3">
                                    <span className="px-2 py-1 rounded-full bg-zinc-800 text-xs">
                                        {tx.category}
                                    </span>
                                </td>
                                <td className={`px-4 py-3 text-right font-bold ${tx.type === 'income' ? 'text-green-500' : 'text-red-500'}`}>
                                    {tx.type === 'income' ? '+' : '-'}$ {tx.amount.toFixed(2)}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {transactions.length === 0 && (
                    <p className="text-center py-4">No recent transactions.</p>
                )}
            </div>
        </div>
    );
}
