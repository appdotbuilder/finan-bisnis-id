<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Transaction;
use App\Models\TransactionCategory;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Carbon\Carbon;

class DashboardController extends Controller
{
    /**
     * Display the dashboard.
     */
    public function index(Request $request)
    {
        // Get current month transactions
        $startOfMonth = Carbon::now()->startOfMonth();
        $endOfMonth = Carbon::now()->endOfMonth();

        // Calculate totals for current month
        $pemasukanTotal = Transaction::whereHas('category', function ($q) {
            $q->where('type', 'pemasukan');
        })->forPeriod($startOfMonth, $endOfMonth)->sum('amount');

        $pengeluaranTotal = Transaction::whereHas('category', function ($q) {
            $q->where('type', 'pengeluaran');
        })->forPeriod($startOfMonth, $endOfMonth)->sum('amount');

        $pengembalianTotal = Transaction::whereHas('category', function ($q) {
            $q->where('type', 'pengembalian');
        })->forPeriod($startOfMonth, $endOfMonth)->sum('amount');

        $saldoAkhir = $pemasukanTotal - $pengeluaranTotal + $pengembalianTotal;

        // Recent transactions
        $recentTransactions = Transaction::with(['category', 'user'])
            ->latest('transaction_date')
            ->limit(10)
            ->get();

        // Monthly chart data (last 6 months)
        $chartData = [];
        for ($i = 5; $i >= 0; $i--) {
            $month = Carbon::now()->subMonths($i);
            $monthStart = $month->copy()->startOfMonth();
            $monthEnd = $month->copy()->endOfMonth();

            $pemasukan = Transaction::whereHas('category', function ($q) {
                $q->where('type', 'pemasukan');
            })->forPeriod($monthStart, $monthEnd)->sum('amount');

            $pengeluaran = Transaction::whereHas('category', function ($q) {
                $q->where('type', 'pengeluaran');
            })->forPeriod($monthStart, $monthEnd)->sum('amount');

            $chartData[] = [
                'month' => $month->format('M Y'),
                'pemasukan' => (float) $pemasukan,
                'pengeluaran' => (float) $pengeluaran,
            ];
        }

        return Inertia::render('dashboard', [
            'summary' => [
                'pemasukan_total' => (float) $pemasukanTotal,
                'pengeluaran_total' => (float) $pengeluaranTotal,
                'pengembalian_total' => (float) $pengembalianTotal,
                'saldo_akhir' => (float) $saldoAkhir,
            ],
            'recent_transactions' => $recentTransactions,
            'chart_data' => $chartData,
        ]);
    }
}