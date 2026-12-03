import { SectionHeader } from "@/components/common/section-header";

export default function FarmingDetailLoading() {
  return (
    <div className="flex flex-col animate-pulse">
      <SectionHeader title="Loading..." eyebrow="Farming Operation" />
      <div className="container mx-auto px-4 py-12 space-y-6">
        <div className="h-64 bg-border rounded-xl w-full" />
        <div className="h-4 bg-border rounded w-3/4" />
        <div className="h-6 bg-border rounded w-1/2 mb-2" />
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-8 space-y-6">
            <div className="h-4 bg-border rounded w-1/4 mb-2" />
            <div className="h-24 bg-border rounded" />
            <div className="h-24 bg-border rounded" />
            <div className="h-24 bg-border rounded" />
            <div className="h-24 bg-border rounded" />
          </div>
          <div className="lg:col-span-4">
            <div className="h-12 bg-border rounded w-full mb-6" />
            <div className="h-16 bg-border rounded w-full mb-4" />
            <div className="h-16 bg-border rounded w-full mb-4" />
            <div className="h-16 bg-border rounded w-full mb-4" />
          </div>
        </div>
      </div>
    </div>
  );
}
