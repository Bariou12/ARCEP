import { FullWidthBanner } from "@/components/banners/FullWidthBanner";

type BreadcrumbItem = {
  label: string;
  href?: string;
};

interface ResourcesDetailHeaderProps {
  breadcrumb?: BreadcrumbItem[];
  title: string;
  subtitle: string;
  backgroundImage?: string;
}

export default function ResourcesDetailHeader({
  breadcrumb,
  title,
  subtitle,
  backgroundImage = "/images/market.png",
}: ResourcesDetailHeaderProps) {
  return (
    <FullWidthBanner
      title={title}
      description={subtitle}
      breadcrumb={breadcrumb}
      backgroundImage={backgroundImage}
      gradientOverlay="linear-gradient(270deg, rgba(0, 102, 126, 0.00) 0%, rgba(0, 102, 126, 0.82) 39.69%, #00667E 62.52%, #00667E 100%)"
    />
  );
}

