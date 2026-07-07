import type { ReactNode } from "react";

interface TAppContainerProps {
  children: ReactNode;
}

export function AppContainer({ children }: TAppContainerProps) {
  return (
    <div className="min-h-full bg-page px-container-outer pt-container-top pb-container-outer">
      <div className="mx-auto w-full max-w-container rounded-card bg-surface shadow-card">
        <div className="px-container-inner-x py-container-inner-y">
          {children}
        </div>
      </div>
    </div>
  );
}
