
"use client";

import { useState } from "react";
import { ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";

const settingsData = [
  {
    title: "GENERAL",
    items: [
      { title: "Attendance Settings", value: "attendance" },
      { title: "Payroll Settings", value: "payroll" },
    ],
  },
  {
    title: "SYSTEM",
    items: [
      { title: "Roles & Permissions", value: "roles" },
    ],
  },
];

const SettingsPage = () => {
  const [activeTab, setActiveTab] = useState("attendance");

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_3fr]">
      {/* Settings Navigation */}
      <Card className="rounded-xl shadow-none p-0 lg:h-[calc(100vh-100px)] bg-sidebar">
        <CardContent className="p-0">
          <nav className="flex flex-row gap-4 overflow-x-auto p-3 lg:h-full lg:flex-col lg:gap-2 lg:overflow-y-auto">
            {settingsData.map((group) => (
              <div key={group.title} className="flex shrink-0 flex-col gap-2">
                <h2 className="hidden px-3 pt-4 text-xs font-semibold uppercase text-muted-foreground lg:block">
                  {group.title}
                </h2>

                {group.items.map((item) => {
                  const isActive = activeTab === item.value;

                  return (
                    <button
                      key={item.value}
                      type="button"
                      onClick={() => setActiveTab(item.value)}
                      className={cn(
                        "flex items-center justify-between gap-3 rounded-md px-3 py-2 text-md",
                        "hover:bg-primary hover:text-sidebar-accent-foreground",
                        isActive
                          ? "bg-primary text-sidebar-accent-foreground"
                          : "text-sidebar-foreground"
                      )}
                    >
                      <span className="whitespace-nowrap">{item.title}</span>
                      <ChevronRight className="size-4 shrink-0" />
                    </button>
                  );
                })}
              </div>
            ))}
          </nav>
        </CardContent>
      </Card>

      <Card className="rounded-xl shadow-none lg:min-h-[calc(100vh-100px)]">
        <CardContent className="p-6">
          {activeTab === "attendance" && (
            <div>
              <h2 className="text-lg font-semibold">Attendance Settings</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Manage your organization's attendance configuration.
              </p>
            </div>
          )}

          {activeTab === "payroll" && (
            <div>
              <h2 className="text-lg font-semibold">Payroll Settings</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Manage payroll configuration and salary calculation rules.
              </p>
            </div>
          )}

          {activeTab === "roles" && (
            <div>
              <h2 className="text-lg font-semibold">Roles & Permissions</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Manage user roles and their permissions.
              </p>
            </div>
          )}

        </CardContent>
      </Card>
    </div>
  );
};

export default SettingsPage;
