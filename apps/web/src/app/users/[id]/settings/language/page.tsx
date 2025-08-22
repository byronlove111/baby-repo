import { ProfileEditor } from "@/components/profile-editor"

export default function LanguageSettingsPage({ params }: { params: { id: string } }) {
  return (
    <ProfileEditor
      userId={params.id}
      section="settings/language"
      title="🌍 Langue"
      description="Choisissez votre langue préférée pour l'interface."
      fields={[
        {
          key: 'language',
          label: 'Langue préférée',
          type: 'select',
          options: [
            { value: 'fr', label: 'Français' },
            { value: 'en', label: 'English' },
            { value: 'es', label: 'Español' },
            { value: 'de', label: 'Deutsch' },
            { value: 'it', label: 'Italiano' }
          ]
        }
      ]}
    />
  )
}