import { ProfileEditor } from "@/components/profile-editor"

export default function ContactProfilePage({ params }: { params: { id: string } }) {
  return (
    <ProfileEditor
      userId={params.id}
      section="profile/contact"
      title="📱 Informations de Contact"
      description="Ajoutez vos informations de contact pour que les autres puissent vous joindre."
      fields={[
        {
          key: 'phone',
          label: 'Numéro de téléphone',
          type: 'text',
          placeholder: 'Ex: 01 23 45 67 89'
        }
      ]}
    />
  )
}