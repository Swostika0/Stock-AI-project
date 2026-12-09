import { useLocation } from "react-router-dom";
import PageTitle from "../components/common/PageTitle.jsx";

export default function ComingSoon() {
  const { pathname } = useLocation();
  const name = pathname.replace("/", "").replace(/-/g, " ") || "page";

  return (
    <PageTitle
      eyebrow="COMING SOON"
      title={name.charAt(0).toUpperCase() + name.slice(1)}
      subtitle="This page has not been built yet."
    />
  );
}