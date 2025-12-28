import { useSearchParams } from 'react-router-dom';

export default function DynamicLandingHeadline() {
    const [searchParams] = useSearchParams();
    const keyword = searchParams.get('keyword');
    const city = "Hyderabad";

    // Capitalize first letter functionality
    const formatKeyword = (str: string) => {
        return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
    };

    const title = keyword
        ? `#1 Doorstep ${formatKeyword(keyword)} Repair in`
        : "#1 Doorstep Laptop Repair in";

    return (
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight tracking-tight">
            {title}{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-500">
                {city}
            </span>
        </h1>
    );
}
