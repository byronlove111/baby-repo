import { ProfileEditor } from "@/components/profile-editor"

export default function ProfessionalProfilePage({ params }: { params: { id: string } }) {
  return (
    <ProfileEditor
      userId={params.id}
      section="profile/professional"
      title="💼 Informations Professionnelles"
      description="Partagez vos informations professionnelles pour enrichir votre profil."
      fields={[
        {
          key: 'profession',
          label: 'Profession',
          type: 'text',
          placeholder: 'Ex: Développeur Full-Stack'
        },
        {
          key: 'company',
          label: 'Entreprise',
          type: 'text',
          placeholder: 'Ex: TechCorp Inc.'
        }
      ]}
    />
  )
}