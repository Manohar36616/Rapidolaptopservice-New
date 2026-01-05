import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { SystemSetting } from "@/types/db";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Save, RefreshCw, Settings } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

export default function SettingsManager() {
    const { toast } = useToast();
    const [settings, setSettings] = useState<SystemSetting[]>([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        fetchSettings();
    }, []);

    async function fetchSettings() {
        setLoading(true);
        const { data, error } = await supabase
            .from('system_settings')
            .select('*')
            .order('key');

        if (error) {
            console.error("Error fetching settings:", error);
            toast({ title: "Error", description: "Failed to load system settings", variant: "destructive" });
        } else {
            setSettings(data as SystemSetting[]);
        }
        setLoading(false);
    }

    async function handleSave(key: string, newValue: string) {
        setSaving(true);
        let valueToSave = newValue;

        const { error } = await supabase
            .from('system_settings')
            .update({ value: valueToSave, updated_at: new Date().toISOString() })
            .eq('key', key);

        if (error) {
            toast({ title: "Save Failed", description: error.message, variant: "destructive" });
        } else {
            toast({ title: "Updated", description: "Setting saved successfully." });
            // Update local state
            setSettings(prev => prev.map(s => s.key === key ? { ...s, value: valueToSave } : s));
        }
        setSaving(false);
    }

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            <Card className="border-none shadow-sm">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Settings className="w-5 h-5 text-slate-500" />
                        System Configuration
                    </CardTitle>
                    <CardDescription>
                        Manage global application variables like fees, taxes, and contact info.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {loading ? (
                        <div className="py-10 text-center text-slate-400">Loading settings...</div>
                    ) : settings.length === 0 ? (
                        <div className="py-10 text-center text-slate-400">
                            No settings found. Run the SQL initialization script.
                        </div>
                    ) : (
                        <div className="grid gap-6 md:grid-cols-2">
                            {settings.map((setting) => (
                                <div key={setting.key} className="space-y-3 p-4 bg-slate-50 rounded-xl border border-slate-100">
                                    <div className="flex justify-between items-start">
                                        <div className="space-y-1">
                                            <Label htmlFor={setting.key} className="text-base font-semibold text-slate-900">
                                                {setting.label}
                                            </Label>
                                            <p className="text-xs text-slate-500">{setting.description}</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-2">
                                        {setting.value === "true" || setting.value === "false" || typeof setting.value === 'boolean' ? (
                                            <div className="flex items-center gap-3 bg-white p-2 rounded border border-slate-200 w-full justify-between">
                                                <span className="text-sm font-medium text-slate-600">
                                                    Status: <span className={setting.value.toString() === "true" ? "text-emerald-600" : "text-rose-600"}>
                                                        {setting.value.toString() === "true" ? "Enabled" : "Disabled"}
                                                    </span>
                                                </span>
                                                <Switch
                                                    checked={setting.value.toString() === "true"}
                                                    onCheckedChange={(checked) => handleSave(setting.key, checked.toString())}
                                                    disabled={saving}
                                                />
                                            </div>
                                        ) : (
                                            <>
                                                <Input
                                                    id={setting.key}
                                                    value={setting.value?.toString()}
                                                    className="bg-white"
                                                    onChange={(e) => {
                                                        const newSettings = [...settings];
                                                        const idx = newSettings.findIndex(s => s.key === setting.key);
                                                        if (idx !== -1) {
                                                            newSettings[idx].value = e.target.value;
                                                            setSettings(newSettings);
                                                        }
                                                    }}
                                                />
                                                <Button
                                                    size="icon"
                                                    onClick={() => handleSave(setting.key, setting.value?.toString())}
                                                    disabled={saving}
                                                    className="shrink-0 bg-slate-900 hover:bg-slate-800"
                                                >
                                                    <Save className="w-4 h-4" />
                                                </Button>
                                            </>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
