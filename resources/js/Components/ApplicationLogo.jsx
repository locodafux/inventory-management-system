export default function ApplicationLogo(props) {
    return (
        <svg
            {...props}
            viewBox="0 0 64 64"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
        >
            <rect x="2" y="2" width="60" height="60" rx="18" fill="url(#logo-gradient)" />
            <path d="M18 22.5C18 20.0147 20.0147 18 22.5 18H29.5C31.9853 18 34 20.0147 34 22.5V29.5C34 31.9853 31.9853 34 29.5 34H22.5C20.0147 34 18 31.9853 18 29.5V22.5Z" fill="white" fillOpacity="0.96" />
            <path d="M30 34H39.5C42.5376 34 45 36.4624 45 39.5V41.5C45 44.5376 42.5376 47 39.5 47H24.5C21.4624 47 19 44.5376 19 41.5V39.5C19 36.4624 21.4624 34 24.5 34H30Z" fill="#BFDBFE" />
            <path d="M36 18H41.5C43.433 18 45 19.567 45 21.5V27C45 28.933 43.433 30.5 41.5 30.5H36V18Z" fill="#60A5FA" />
            <defs>
                <linearGradient id="logo-gradient" x1="8" y1="6" x2="57" y2="58" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#2563EB" />
                    <stop offset="1" stopColor="#0F172A" />
                </linearGradient>
            </defs>
        </svg>
    );
}
