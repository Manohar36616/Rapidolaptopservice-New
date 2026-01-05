import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";

export const useSystemSettings = () => {
    const [settings, setSettings] = useState({
        gst_percentage: 18, // Default
        platform_fee: 99,   // Default
        support_email: '',
        support_phone: ''
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchSettings = async () => {
            const { data, error } = await supabase.from('system_settings').select('*');
            if (!error && data) {
                const newSettings = { ...settings };
                data.forEach((s: any) => {
                    if (s.key === 'gst_percentage') newSettings.gst_percentage = Number(s.value);
                    if (s.key === 'platform_fee') newSettings.platform_fee = Number(s.value);
                    if (s.key === 'support_email') newSettings.support_email = s.value;
                    if (s.key === 'support_phone') newSettings.support_phone = s.value;
                });
                setSettings(newSettings);
            }
            setLoading(false);
        };

        fetchSettings();
    }, []);

    return { settings, loading };
};
