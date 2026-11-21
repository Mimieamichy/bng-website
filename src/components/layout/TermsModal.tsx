import { useEffect, useState } from "react";
import { Download, ExternalLink, FileText, X } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { SITE } from "@/data/site";

const OPEN_TERMS_EVENT = "bng:open-terms-modal";
const PDF_URL = "/BERI_Home_Improvement_Terms_and_Conditions.pdf";

/**
 * Triggers the Terms & Conditions modal on the current tab.
 */
export function openTermsModal() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(OPEN_TERMS_EVENT));
  }
}

export function TermsModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleOpen = () => setOpen(true);
    window.addEventListener(OPEN_TERMS_EVENT, handleOpen);
    return () => window.removeEventListener(OPEN_TERMS_EVENT, handleOpen);
  }, []);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="fixed left-[50%] top-[50%] z-50 flex h-[90vh] w-[96vw] max-w-5xl translate-x-[-50%] translate-y-[-50%] flex-col gap-0 overflow-hidden rounded-xl border bg-background p-0 shadow-2xl">
        {/* Modal Header */}
        <div className="flex shrink-0 items-center justify-between border-b bg-card px-5 py-3.5">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <DialogTitle className="font-display text-base font-bold text-foreground sm:text-lg">
                Terms & Conditions
              </DialogTitle>
              <p className="text-xs text-muted-foreground">
                {SITE.legalName} · Company Reg No. {SITE.companyNumber}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 pr-8">
            <Button asChild size="sm" variant="outline" className="hidden sm:inline-flex">
              <a
                href={PDF_URL}
                download="BERI_Home_Improvement_Terms_and_Conditions.pdf"
                className="flex items-center gap-1.5"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download</span>
              </a>
            </Button>
            <Button asChild size="sm" variant="ghost" className="hidden sm:inline-flex" title="Open in new window">
              <a href={PDF_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1">
                <ExternalLink className="h-3.5 w-3.5" />
                <span className="sr-only sm:not-sr-only">Pop out</span>
              </a>
            </Button>
          </div>
        </div>

        {/* Modal Body: Embedded PDF Viewer */}
        <div className="relative flex-1 bg-muted/30">
          <object
            data={`${PDF_URL}#toolbar=1&navpanes=0`}
            type="application/pdf"
            className="h-full w-full border-0"
          >
            {/* Fallback for browsers that don't support inline PDF rendering */}
            <iframe
              src={`${PDF_URL}#toolbar=1`}
              title="Terms and Conditions PDF"
              className="h-full w-full border-0"
            >
              <div className="flex h-full flex-col items-center justify-center p-8 text-center">
                <FileText className="h-12 w-12 text-muted-foreground" />
                <p className="mt-3 font-display text-base font-bold text-foreground">
                  Terms & Conditions Document
                </p>
                <p className="mt-1 max-w-sm text-xs text-muted-foreground">
                  Your device browser does not support embedded PDF preview. You can open or download the PDF directly.
                </p>
                <div className="mt-5 flex gap-3">
                  <Button asChild size="sm">
                    <a href={PDF_URL} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="mr-1.5 h-3.5 w-3.5" /> Open PDF
                    </a>
                  </Button>
                  <Button asChild size="sm" variant="outline">
                    <a href={PDF_URL} download="BERI_Home_Improvement_Terms_and_Conditions.pdf">
                      <Download className="mr-1.5 h-3.5 w-3.5" /> Download
                    </a>
                  </Button>
                </div>
              </div>
            </iframe>
          </object>
        </div>

        {/* Mobile footer with actions */}
        <div className="flex shrink-0 items-center justify-between border-t bg-card px-4 py-2 sm:hidden">
          <span className="text-xs text-muted-foreground">{SITE.address}</span>
          <div className="flex items-center gap-2">
            <Button asChild size="sm" variant="outline">
              <a href={PDF_URL} download="BERI_Home_Improvement_Terms_and_Conditions.pdf">
                <Download className="mr-1 h-3.5 w-3.5" /> Download
              </a>
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
