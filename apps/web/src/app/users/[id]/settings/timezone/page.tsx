import { ProfileEditor } from "@/components/profile-editor"

export default function TimezoneSettingsPage({ params }: { params: { id: string } }) {
  return (
    <ProfileEditor
      userId={params.id}
      section="settings/timezone"
      title="🕐 Fuseau Horaire"
      description="Configurez votre fuseau horaire pour une expérience optimale."
      fields={[
        {
          key: 'timezone',
          label: 'Fuseau horaire',
          type: 'select',
          options: [
            { value: 'Europe/Paris', label: 'Europe/Paris (UTC+1)' },
            { value: 'Europe/London', label: 'Europe/London (UTC+0)' },
            { value: 'America/New_York', label: 'America/New_York (UTC-5)' },
            { value: 'America/Los_Angeles', label: 'America/Los_Angeles (UTC-8)' },
            { value: 'Asia/Tokyo', label: 'Asia/Tokyo (UTC+9)' },
            { value: 'Australia/Sydney', label: 'Australia/Sydney (UTC+10)' }
          ]
        }
      ]}
    />
  )
}