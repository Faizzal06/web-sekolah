import Link from 'next/link';

interface HeaderProps {
    title: string;
    subtitle?: string;
    backgroundImage?: string;
    centered?: boolean;
}

export default function Header({ title, subtitle, backgroundImage, centered = true }: HeaderProps) {
    return (
        <div className="relative overflow-hidden bg-gradient-to-br from-green-900 via-emerald-800 to-green-700 text-white">
            {/* Background Decorations */}
            <div className="absolute inset-0 z-0">
                {backgroundImage ? (
                    <div className="relative w-full h-full">
                        <div
                            className="absolute inset-0 bg-cover bg-center scale-105 animate-zoom-in"
                            style={{
                                backgroundImage: `url(${backgroundImage})`,
                                animationDuration: '20s'
                            }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-green-900/90 via-green-800/80 to-green-900/60" />
                    </div>
                ) : (
                    <div className="absolute inset-0 bg-gradient-to-br from-green-900 via-emerald-800 to-green-700" />
                )}

                {/* Decorative Elements */}
                <div className="absolute top-0 left-0 w-72 h-72 bg-emerald-500/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-green-600/10 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl" />

                {/* Grid Pattern */}
                <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5" />
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
                <div className={`max-w-3xl ${centered ? 'mx-auto text-center' : ''}`}>
                    <div className={`inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6 ${centered ? 'justify-center' : ''}`}>
                        <div className="w-2 h-2 bg-emerald-300 rounded-full animate-pulse" />
                        <span className="text-sm font-medium text-emerald-100">MTs Nusa</span>
                    </div>

                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                        {title}
                    </h1>

                    {subtitle && (
                        <p className="text-xl text-green-100 leading-relaxed max-w-2xl mx-auto">
                            {subtitle}
                        </p>
                    )}
                </div>
            </div>

            {/* Bottom Decoration */}
            <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent opacity-10" />
        </div>
    );
}

