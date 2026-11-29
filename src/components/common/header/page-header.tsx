
"use client";

import { useAuthStore } from "@/store/auth-store";
import { SearchBox } from "../search/search-box";
import AddButton from "./add-button";
import { Button } from "@/components/ui/button";
import { SlidersHorizontal } from "lucide-react";

interface PageHeaderProps {
  title: string;
  subTitle?: string;
  url?: string;
  buttonTitle?: string;
  showSearch?: boolean;
  showFilter?: boolean;
  onFilterClick?: () => void;
  children?: React.ReactNode
}

const PageHeader = ({
  title,
  subTitle,
  url,
  buttonTitle,
  showSearch = false,
  showFilter = false,
  onFilterClick,
  children,
}: PageHeaderProps) => {
  const { user } = useAuthStore();

  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="w-full space-y-1">
        <h1 className="text-lg font-semibold tracking-tight sm:text-xl">
          {title}
        </h1>

        {subTitle && (
          <p className="text-muted-foreground text-xs sm:text-sm">
            {subTitle}
          </p>
        )}
      </div>

      {(showSearch || showFilter || (url && buttonTitle)) && (
        <div className="flex w-full items-center justify-end gap-2">
          {showSearch && <SearchBox />}

          {showFilter && (
            <Button
              type="button"
              variant="outline"
              onClick={onFilterClick}
              className="shrink-0 gap-2"
            >
              <SlidersHorizontal className="size-4" />
              Filter
            </Button>
          )}

          {children}

          {url && buttonTitle && (
            <AddButton buttonTitle={buttonTitle} url={url} />
          )}
        </div>
      )}
    </header>
  );
};

export default PageHeader;
