// import AppLogoIcon from './app-logo-icon';

export default function AppLogo() {
    return (
        <>
            <div className="flex aspect-square size-8 items-center justify-center rounded-md bg-gradient-to-r from-blue-600 to-blue-700 text-white">
                <span className="text-lg font-bold">💰</span>
            </div>
            <div className="ml-1 grid flex-1 text-left text-sm">
                <span className="mb-0.5 truncate leading-tight font-semibold bg-gradient-to-r from-blue-700 to-slate-700 bg-clip-text text-transparent">KeuanganKu</span>
                <span className="truncate text-xs text-muted-foreground">Manajemen Keuangan</span>
            </div>
        </>
    );
}
