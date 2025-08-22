import { ProfileEditor } from "@/components/profile-editor"

export default function AddressProfilePage({ params }: { params: { id: string } }) {
  return (
    <ProfileEditor
      userId={params.id}
      section="profile/address"
      title="🏠 Adresse"
      description="Renseignez votre adresse pour une expérience personnalisée."
      fields={[
        {
          key: 'address',
          label: 'Adresse complète',
          type: 'text',
          placeholder: 'Ex: 123 Rue de la Paix'
        },
        {
          key: 'city',
          label: 'Ville',
          type: 'text',
          placeholder: 'Ex: Paris'
        },
        {
          key: 'postalCode',
          label: 'Code postal',
          type: 'text',
          placeholder: 'Ex: 75001'
        },
        {
          key: 'country',
          label: 'Pays',
          type: 'text',
          placeholder: 'Ex: France'
        }
      ]}
    />
  )
}