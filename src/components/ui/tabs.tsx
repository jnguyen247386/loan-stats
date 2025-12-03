"use client";

import { type ReactNode, useState } from "react";
import clsx from "clsx";

type TabKey = string;

export type TabItem = {
  key: TabKey;
  label: string;
};

type TabsProps = {
  tabs: readonly TabItem[];
  defaultKey: TabKey;
  onChange?: (key: TabKey) => void;
  children: (activeKey: TabKey) => ReactNode;
};

export function Tabs({ tabs, defaultKey, onChange, children }: TabsProps) {
  const [active, setActive] = useState<TabKey>(defaultKey);

  function handleChange(key: TabKey) {
    setActive(key);
    onChange?.(key);
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="inline-flex rounded-full border bg-muted p-1 text-sm">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => handleChange(tab.key)}
            className={clsx(
              "rounded-full px-4 py-1.5 transition",
              active === tab.key
                ? "bg-background shadow-sm"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div>{children(active)}</div>
    </div>
  );
}
