import { useLocation } from "wouter";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { TornPaper } from "@/components/TornPaper";
import namingAdultImage from "@/assets/naming.webp";
import namingChildImage from "@/assets/child-naming.webp";

const options = [
  { type: "child", title: "Child", text: "Welcome a new life into the world", image: namingChildImage },
  { type: "adult", title: "Adult", text: "Mark a new beginning or significant transition", image: namingAdultImage },
];

interface NamingDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

/** Asks whether a naming ceremony is for an adult or a child, then opens that page. */
export default function NamingDialog({ open, onOpenChange }: NamingDialogProps) {
  const [, setLocation] = useLocation();

  const select = (type: string) => {
    onOpenChange(false);
    setLocation(`/services/naming-ceremonies/${type}`);
    window.scrollTo(0, 0);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="max-w-2xl max-h-[calc(100dvh-2rem)] overflow-y-auto bg-transparent border-0 shadow-none p-0"
        data-testid="modal-naming-selection"
      >
        <TornPaper className="p-6 pb-8 [--paper:#f5f1e8]">
          <DialogHeader>
            <DialogTitle className="font-['Instrument_Serif',serif] text-3xl text-center text-black mb-3">
              Naming Ceremony
            </DialogTitle>
            <DialogDescription className="text-center font-['Nunito',sans-serif] text-black mt-2 text-base">
              Is this ceremony for an adult or a child?
            </DialogDescription>
          </DialogHeader>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-6 mt-4">
            {options.map(({ type, title, text, image }) => (
              <TornPaper
                key={type}
                role="button"
                tabIndex={0}
                className="torn-paper-link"
                onClick={() => select(type)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    select(type);
                  }
                }}
                data-testid={`card-naming-${type}`}
              >
                <div className="h-36 sm:h-48 pt-3 flex items-center justify-center">
                  <img
                    src={image}
                    alt={`${title} Naming Ceremony`}
                    className="max-w-full max-h-full object-contain"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="p-3 sm:p-6 text-center">
                  <h3 className="text-lg sm:text-2xl font-['Instrument_Serif',serif] text-black mb-1 sm:mb-2">
                    {title}
                  </h3>
                  <p className="text-xs sm:text-sm font-['Nunito',sans-serif] text-gray-700">{text}</p>
                </div>
              </TornPaper>
            ))}
          </div>
        </TornPaper>
      </DialogContent>
    </Dialog>
  );
}
