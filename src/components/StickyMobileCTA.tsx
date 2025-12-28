import { useState, useEffect } from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { Button } from "@/components/ui/button";
import WhatsAppIcon from "@/components/WhatsAppIcon";

interface StickyMobileCTAProps {
    onBookNow?: () => void;
}

export default function StickyMobileCTA({ onBookNow }: StickyMobileCTAProps) {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            // Show after scrolling down 300px (past hero)
            if (window.scrollY > 300) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleWhatsAppClick = () => {
        if (onBookNow) {
            onBookNow();
        } else {
            window.open('https://wa.me/919346583393?text=Hi%2C%20I%20saw%20your%20ad%20and%20need%20repair%20service', '_blank');
        }
    };

    if (!isVisible) return null;

    return (
        <div className="fixed bottom-0 left-0 right-0 z-[60] bg-white border-t border-gray-200 p-3 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] md:hidden animate-in slide-in-from-bottom duration-300">
            <div className="flex gap-3">
                <Button
                    variant="outline"
                    className="flex-1 gap-2 border-blue-600 text-blue-600 hover:bg-blue-50"
                    onClick={() => window.location.href = 'tel:+919346583393'}
                >
                    <Phone className="h-4 w-4 animate-pulse" />
                    Call Now
                </Button>
                <Button
                    className="flex-1 gap-2 bg-green-600 hover:bg-green-700 text-white"
                    onClick={handleWhatsAppClick}
                >
                    <WhatsAppIcon className="h-4 w-4" />
                    WhatsApp
                </Button>
            </div>
        </div>
    );
}
