import { useEffect } from "react";

/**
 * Custom hook to set document title for accessibility (WCAG 2.4.2)
 * @param title - The title to set for the page
 */
export function useDocumentTitle(title: string) {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = `${title} - MindCare`;
    
    return () => {
      document.title = previousTitle;
    };
  }, [title]);
}
