import './globals.css';

export const metadata = {
    title: 'I-VECTOR | SOC Simulator',
    description: 'Intelligent Virtual Environment for Cyberthreat Training and Operational Response - Train like a real SOC analyst',
    keywords: ['SOC', 'cybersecurity', 'training', 'simulator', 'SIEM', 'EDR', 'threat hunting', 'MITRE ATT&CK'],
    authors: [{ name: 'I-VECTOR Team' }],
    openGraph: {
        title: 'I-VECTOR | SOC Simulator',
        description: 'Train like a real SOC analyst with AI-powered cybersecurity simulations',
        type: 'website',
        locale: 'en_US',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'I-VECTOR | SOC Simulator',
        description: 'Train like a real SOC analyst with AI-powered cybersecurity simulations',
    },
    robots: {
        index: true,
        follow: true,
    },
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <head>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link
                    href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Roboto+Mono:wght@400;500;600&display=swap"
                    rel="stylesheet"
                />
                <link rel="icon" href="/favicon.ico" sizes="any" />
            </head>
            <body>
                {children}
            </body>
        </html>
    );
}
