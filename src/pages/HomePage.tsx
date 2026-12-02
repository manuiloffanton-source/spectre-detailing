import { useState } from 'react';
import { Navigation } from '../components/Navigation';
import { BookingDrawer } from '../components/BookingDrawer';
import { ServiceDetailDrawer } from '../components/ServiceDetailDrawer';
import { ProjectDetailModal } from '../components/ProjectDetailModal';
import { HeroArrival } from '../sections/HeroArrival';
import { PhilosophySection } from '../sections/PhilosophySection';
import { CraftSection } from '../sections/CraftSection';
import { TransformationSection } from '../sections/TransformationSection';
import { CollectionSection } from '../sections/CollectionSection';
import { AtelierSection } from '../sections/AtelierSection';
import type { ServiceSpec } from '../data/services';
import type { ProjectCase } from '../data/projects';

export function HomePage() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingServiceId, setBookingServiceId] = useState<string | undefined>(undefined);
  const [activeServiceDetail, setActiveServiceDetail] = useState<ServiceSpec | null>(null);
  const [activeProject, setActiveProject] = useState<ProjectCase | null>(null);

  const openBooking = (serviceId?: string) => {
    setBookingServiceId(serviceId);
    setBookingOpen(true);
  };

  return (
    <>
      <Navigation onOpenBooking={openBooking} />

      <main>
        <HeroArrival onOpenBooking={() => openBooking()} />
        <PhilosophySection />
        <CraftSection
          onSelectServiceDetail={setActiveServiceDetail}
          onOpenBooking={openBooking}
        />
        <TransformationSection />
        <CollectionSection onSelectProject={setActiveProject} />
        <AtelierSection onOpenBooking={() => openBooking()} />
      </main>

      <ServiceDetailDrawer
        service={activeServiceDetail}
        onClose={() => setActiveServiceDetail(null)}
        onBookService={(serviceId) => openBooking(serviceId)}
      />

      <ProjectDetailModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onBookService={(serviceId) => openBooking(serviceId)}
      />

      <BookingDrawer
        open={bookingOpen}
        preselectedService={bookingServiceId}
        onClose={() => setBookingOpen(false)}
      />
    </>
  );
}
