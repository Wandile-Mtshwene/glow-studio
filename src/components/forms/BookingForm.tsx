import { useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { AnimatePresence, motion } from 'framer-motion'
import { toast } from 'react-hot-toast'
import { CheckCircle, Loader2 } from 'lucide-react'
import Button from '@/components/ui/Button'
import { cn } from '@/lib/utils'
import { bookingSchema, type BookingFormData } from '@/lib/schemas'
import { services } from '@/data/services'
import { team } from '@/data/team'

const TIME_SLOTS = [
  '09:00',
  '10:00',
  '11:00',
  '12:00',
  '13:00',
  '14:00',
  '15:00',
  '16:00',
  '17:00',
]

const UNAVAILABLE_SLOTS = new Set(['11:00', '14:00'])

const today = new Date().toISOString().split('T')[0]

const inputStyles =
  'w-full rounded-lg border border-cream-300 bg-cream-50 px-4 py-3 text-plum-900 placeholder:text-plum-400 transition-colors focus:border-rose-400 focus:outline-none'

export default function BookingForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submittedData, setSubmittedData] = useState<BookingFormData | null>(null)

  const {
    register,
    handleSubmit,
    setValue,
    control,
    reset,
    formState: { errors },
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      service: '',
      stylist: '',
      date: '',
      time: '',
      notes: '',
    },
  })

  const selectedTime = useWatch({ control, name: 'time' })

  const onSubmit = async (data: BookingFormData) => {
    setIsSubmitting(true)
    await new Promise((r) => setTimeout(r, 1200))
    setIsSubmitting(false)
    setSubmittedData(data)
    toast.success("Booking request sent! We'll confirm shortly.")
  }

  const handleBookAnother = () => {
    reset()
    setSubmittedData(null)
  }

  const selectedServiceName =
    services.find((s) => s.id === submittedData?.service)?.name ?? ''
  const selectedStylistName =
    submittedData?.stylist === 'any'
      ? 'Any available stylist'
      : team.find((member) => member.id === submittedData?.stylist)?.name ?? ''

  return (
    <div className="rounded-2xl border border-cream-200 bg-white p-6 shadow-sm sm:p-10">
      <AnimatePresence mode="wait">
        {submittedData ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="flex flex-col items-center py-8 text-center"
          >
            <CheckCircle className="h-16 w-16 text-rose-500" aria-hidden="true" />
            <h2 className="mt-6 text-3xl sm:text-4xl">Booking Request Sent!</h2>
            <p className="mt-3 max-w-md text-plum-600">
              Thanks, {submittedData.name.split(' ')[0]}. We&apos;ve received your request
              and will confirm your appointment via phone or email shortly.
            </p>

            <dl className="mt-8 grid w-full max-w-sm grid-cols-2 gap-x-6 gap-y-3 rounded-xl border border-cream-200 bg-cream-50 p-6 text-left">
              <dt className="text-sm uppercase tracking-wider text-plum-400">Service</dt>
              <dd className="text-sm text-plum-900">{selectedServiceName}</dd>

              <dt className="text-sm uppercase tracking-wider text-plum-400">Stylist</dt>
              <dd className="text-sm text-plum-900">{selectedStylistName}</dd>

              <dt className="text-sm uppercase tracking-wider text-plum-400">Date</dt>
              <dd className="text-sm text-plum-900">{submittedData.date}</dd>

              <dt className="text-sm uppercase tracking-wider text-plum-400">Time</dt>
              <dd className="text-sm text-plum-900">{submittedData.time}</dd>
            </dl>

            <Button
              type="button"
              variant="primary"
              size="lg"
              className="mt-8"
              onClick={handleBookAnother}
            >
              Book Another Appointment
            </Button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="grid grid-cols-1 gap-6 sm:grid-cols-2"
          >
            {/* Name */}
            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-medium text-plum-900">
                Full Name
              </label>
              <input
                id="name"
                type="text"
                placeholder="Your full name"
                className={inputStyles}
                aria-invalid={errors.name ? 'true' : 'false'}
                aria-describedby={errors.name ? 'name-error' : undefined}
                {...register('name')}
              />
              {errors.name && (
                <p id="name-error" className="mt-2 text-sm text-red-500">
                  {errors.name.message}
                </p>
              )}
            </div>

            {/* Phone */}
            <div>
              <label htmlFor="phone" className="mb-2 block text-sm font-medium text-plum-900">
                Phone Number
              </label>
              <input
                id="phone"
                type="tel"
                placeholder="082 555 0142"
                className={inputStyles}
                aria-invalid={errors.phone ? 'true' : 'false'}
                aria-describedby={errors.phone ? 'phone-error' : undefined}
                {...register('phone')}
              />
              {errors.phone && (
                <p id="phone-error" className="mt-2 text-sm text-red-500">
                  {errors.phone.message}
                </p>
              )}
            </div>

            {/* Email */}
            <div className="sm:col-span-2">
              <label htmlFor="email" className="mb-2 block text-sm font-medium text-plum-900">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                className={inputStyles}
                aria-invalid={errors.email ? 'true' : 'false'}
                aria-describedby={errors.email ? 'email-error' : undefined}
                {...register('email')}
              />
              {errors.email && (
                <p id="email-error" className="mt-2 text-sm text-red-500">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Service */}
            <div>
              <label htmlFor="service" className="mb-2 block text-sm font-medium text-plum-900">
                Service
              </label>
              <select
                id="service"
                className={inputStyles}
                defaultValue=""
                aria-invalid={errors.service ? 'true' : 'false'}
                aria-describedby={errors.service ? 'service-error' : undefined}
                {...register('service')}
              >
                <option value="" disabled>
                  Select a service
                </option>
                {services.map((service) => (
                  <option key={service.id} value={service.id}>
                    {service.name} (R{service.price})
                  </option>
                ))}
              </select>
              {errors.service && (
                <p id="service-error" className="mt-2 text-sm text-red-500">
                  {errors.service.message}
                </p>
              )}
            </div>

            {/* Stylist */}
            <div>
              <label htmlFor="stylist" className="mb-2 block text-sm font-medium text-plum-900">
                Stylist / Therapist
              </label>
              <select
                id="stylist"
                className={inputStyles}
                defaultValue=""
                aria-invalid={errors.stylist ? 'true' : 'false'}
                aria-describedby={errors.stylist ? 'stylist-error' : undefined}
                {...register('stylist')}
              >
                <option value="" disabled>
                  Select a stylist
                </option>
                <option value="any">Any available stylist</option>
                {team.map((member) => (
                  <option key={member.id} value={member.id}>
                    {member.name} ({member.role})
                  </option>
                ))}
              </select>
              {errors.stylist && (
                <p id="stylist-error" className="mt-2 text-sm text-red-500">
                  {errors.stylist.message}
                </p>
              )}
            </div>

            {/* Date */}
            <div className="sm:col-span-2">
              <label htmlFor="date" className="mb-2 block text-sm font-medium text-plum-900">
                Preferred Date
              </label>
              <input
                id="date"
                type="date"
                min={today}
                className={inputStyles}
                aria-invalid={errors.date ? 'true' : 'false'}
                aria-describedby={errors.date ? 'date-error' : undefined}
                {...register('date')}
              />
              {errors.date && (
                <p id="date-error" className="mt-2 text-sm text-red-500">
                  {errors.date.message}
                </p>
              )}
            </div>

            {/* Time slots */}
            <div className="sm:col-span-2">
              <span className="mb-2 block text-sm font-medium text-plum-900" id="time-label">
                Preferred Time
              </span>
              <div
                className="grid grid-cols-3 gap-3 sm:grid-cols-5"
                role="group"
                aria-labelledby="time-label"
              >
                {TIME_SLOTS.map((slot) => {
                  const isUnavailable = UNAVAILABLE_SLOTS.has(slot)
                  const isSelected = selectedTime === slot

                  return (
                    <button
                      key={slot}
                      type="button"
                      disabled={isUnavailable}
                      aria-pressed={isSelected}
                      aria-label={
                        isUnavailable
                          ? `${slot} - unavailable`
                          : `Select ${slot} time slot`
                      }
                      onClick={() =>
                        setValue('time', slot, { shouldValidate: true })
                      }
                      className={cn(
                        'rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors',
                        isUnavailable &&
                          'cursor-not-allowed border-cream-200 bg-cream-100 text-plum-400/60 line-through',
                        !isUnavailable &&
                          !isSelected &&
                          'border-cream-300 bg-cream-50 text-plum-600 hover:border-rose-400/50 hover:text-plum-900',
                        !isUnavailable &&
                          isSelected &&
                          'border-rose-500 bg-rose-500 text-cream-50',
                      )}
                    >
                      {slot}
                    </button>
                  )
                })}
              </div>
              {/* Hidden input keeps RHF registration & error state in sync */}
              <input type="hidden" {...register('time')} />
              {errors.time && (
                <p className="mt-2 text-sm text-red-500">{errors.time.message}</p>
              )}
            </div>

            {/* Notes */}
            <div className="sm:col-span-2">
              <label htmlFor="notes" className="mb-2 block text-sm font-medium text-plum-900">
                Anything we should know? (optional)
              </label>
              <textarea
                id="notes"
                rows={4}
                placeholder="Allergies, sensitivities, style references, accessibility needs, etc."
                className={cn(inputStyles, 'resize-none')}
                aria-invalid={errors.notes ? 'true' : 'false'}
                aria-describedby={errors.notes ? 'notes-error' : undefined}
                {...register('notes')}
              />
              {errors.notes && (
                <p id="notes-error" className="mt-2 text-sm text-red-500">
                  {errors.notes.message}
                </p>
              )}
            </div>

            {/* Submit */}
            <div className="sm:col-span-2">
              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full sm:w-auto"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    Booking...
                  </>
                ) : (
                  'Book Appointment'
                )}
              </Button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}
