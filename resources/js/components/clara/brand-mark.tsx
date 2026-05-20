import type { SVGAttributes } from 'react';

export function BrandMark(props: SVGAttributes<SVGElement>) {
    return (
        <svg {...props} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="6" y="6" width="52" height="52" rx="18" fill="currentColor" opacity="0.12" />
            <path
                d="M42 18C38.5 14.9 34.5 13.4 30.1 13.4C18.6 13.4 10.2 22.1 10.2 31.9C10.2 41.9 18.3 50.6 30.2 50.6C34.2 50.6 38.1 49.3 41.5 46.6L37.7 41.4C35.4 43.2 32.9 44 30.3 44C22.9 44 17.5 38.6 17.5 31.8C17.5 25.2 22.9 20 30.1 20C33.1 20 35.8 21 38.1 23.1L42 18Z"
                fill="currentColor"
            />
            <circle cx="45" cy="42" r="6.5" fill="currentColor" />
        </svg>
    );
}
