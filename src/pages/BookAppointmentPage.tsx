import { Link, useSearchParams } from 'react-router-dom';
import { AppointmentBooking } from '../components/booking/AppointmentBooking';
import { APPOINTMENT_OPTIONS } from '../components/booking/bookingConstants';
import type { AppointmentServiceId } from '../components/booking/bookingTypes';
import { Icon } from '../components/ui/Icon';
import { JsonLd } from '../components/ui/JsonLd';
import { Seo } from '../components/ui/Seo';
import { OG_IMAGE, PAGE_META } from '../data/routes';
import { webPageSchema } from '../data/schema';

const VALID_SERVICE_IDS = new Set<AppointmentServiceId>(APPOINTMENT_OPTIONS.map((o) => o.id));

export function BookAppointmentPage() {
  const [searchParams] = useSearchParams();
  const rawService = searchParams.get('service') as AppointmentServiceId | null;
  const defaultService: AppointmentServiceId | '' =
    rawService && VALID_SERVICE_IDS.has(rawService) ? rawService : '';

  return (
    <>
      <Seo page="bookAppointment" path="/book-appointment" />
      <JsonLd
        data={webPageSchema({
          type: 'WebPage',
          path: '/book-appointment',
          name: PAGE_META.bookAppointment.title,
          description: PAGE_META.bookAppointment.description,
          primaryImage: OG_IMAGE,
        })}
        id="schema-webpage"
      />

      <div className="bg-gradient-to-b from-pear via-dawn-50/70 to-pear pt-24 sm:pt-28">
        <div className="container-page">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[0.78rem] font-bold text-midnight/65 sm:text-[0.82rem]">
              <li>
                <Link to="/" className="rounded-full px-1.5 py-0.5 transition-colors hover:text-midnight">
                  Home
                </Link>
              </li>
              <li className="inline-flex items-center gap-1.5">
                <Icon name="ChevronRight" size={13} strokeWidth={2.5} className="opacity-45" />
                <span aria-current="page" className="px-1.5 py-0.5 text-midnight">
                  Book an Appointment
                </span>
              </li>
            </ol>
          </nav>
        </div>

        <AppointmentBooking
          key={defaultService || 'default'}
          id="book-appointment-form"
          defaultService={defaultService}
          className="!pt-6 sm:!pt-8"
        />
      </div>
    </>
  );
}
