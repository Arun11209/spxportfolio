import { FiDownload } from "react-icons/fi";
import Button from "./Button";
import { profile } from "@/data/profile";

// Single source for the résumé download — used in navbar, home, about, footer.
// Real anchor with the `download` attribute so it downloads the new PDF.
export default function ResumeButton({ variant = "accent", size = "md", label = "Download Resume", className = "" }) {
  return (
    <Button
      as="a"
      href={profile.resumeUrl}
      download={profile.resumeFileName}
      variant={variant}
      size={size}
      icon={<FiDownload />}
      className={className}
      data-cursor="link"
    >
      {label}
    </Button>
  );
}
